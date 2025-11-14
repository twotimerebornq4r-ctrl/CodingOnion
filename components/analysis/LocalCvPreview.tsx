"use client";
import { useEffect, useRef, useState } from "react";
import * as tf from "@tensorflow/tfjs";
import * as blazeface from "@tensorflow-models/blazeface";

interface LocalCvPreviewProps {
  participantStreams?: MediaStream[];
}

export default function LocalCvPreview({ participantStreams = [] }: LocalCvPreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [focus, setFocus] = useState(0);
  const [showAlert, setShowAlert] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const loseFocusStart = useRef<number | null>(null);
  const detectorRef = useRef<any>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    let stopped = false;

    async function init() {
      try {
        setError(null);

        // 1. 카메라 권한 확인 및 스트림 가져오기
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error("이 브라우저는 카메라를 지원하지 않습니다.");
        }

        console.log("Requesting camera access...");
        let stream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { width: 640, height: 480 },
          });
          console.log("Camera access granted");
        } catch (err: any) {
          if (err.name === "NotAllowedError") {
            throw new Error("카메라 권한이 거부되었습니다. 브라우저 설정에서 권한을 허용해주세요.");
          } else if (err.name === "NotFoundError") {
            throw new Error("카메라를 찾을 수 없습니다.");
          } else if (err.name === "NotReadableError") {
            throw new Error("카메라가 다른 프로그램에서 사용 중입니다.");
          }
          throw new Error(`카메라 접근 실패: ${err.message || String(err)}`);
        }

        streamRef.current = stream;

        // 2. 비디오 요소에 스트림 연결
        if (!videoRef.current) {
          throw new Error("비디오 요소를 찾을 수 없습니다.");
        }

        videoRef.current.srcObject = stream;

        // 비디오 재생 대기
        await new Promise<void>((resolve, reject) => {
          if (!videoRef.current) {
            reject(new Error("비디오 요소가 없습니다."));
            return;
          }
          const video = videoRef.current;
          const onCanPlay = () => {
            video.removeEventListener("canplay", onCanPlay);
            video.removeEventListener("error", onError);
            resolve();
          };
          const onError = () => {
            video.removeEventListener("canplay", onCanPlay);
            video.removeEventListener("error", onError);
            reject(new Error("비디오 재생 실패"));
          };
          video.addEventListener("canplay", onCanPlay);
          video.addEventListener("error", onError);
          video.play().catch(reject);
        });

        console.log("Video started");

        // 3. Canvas 설정
        if (!canvasRef.current) {
          throw new Error("캔버스 요소를 찾을 수 없습니다.");
        }
        const canvas = canvasRef.current;
        canvas.width = 400;
        canvas.height = 300;

        // 4. 얼굴 검출기 초기화 (브라우저 네이티브 API 우선 시도)
        let useNativeDetector = false;
        if ("FaceDetector" in window) {
          try {
            // @ts-ignore
            detectorRef.current = new FaceDetector({
              fastMode: true,
              maxDetections: 5,
            });
            useNativeDetector = true;
            console.log("Using native FaceDetector API");
          } catch (err) {
            console.warn("Native FaceDetector failed, trying TensorFlow.js", err);
          }
        }

        // 5. TensorFlow.js BlazeFace 사용 (네이티브 API가 없거나 실패한 경우)
        if (!useNativeDetector) {
          console.log("Initializing TensorFlow.js backend...");
          try {
            // WebGL 백엔드 먼저 시도
            const backends = ['webgl', 'cpu'];
            let backendInitialized = false;
            
            for (const backend of backends) {
              try {
                await tf.setBackend(backend);
                await tf.ready();
                const currentBackend = tf.getBackend();
                if (currentBackend) {
                  console.log(`TensorFlow.js backend ready: ${currentBackend}`);
                  backendInitialized = true;
                  break;
                }
              } catch (err) {
                console.warn(`Failed to initialize ${backend} backend:`, err);
                continue;
              }
            }
            
            if (!backendInitialized) {
              // 마지막 시도: 자동 백엔드
              await tf.ready();
              const currentBackend = tf.getBackend();
              if (currentBackend) {
                console.log(`TensorFlow.js backend ready (auto): ${currentBackend}`);
              } else {
                throw new Error("TensorFlow.js 백엔드를 초기화할 수 없습니다.");
              }
            }
          } catch (err: any) {
            throw new Error(`TensorFlow.js 백엔드 초기화 실패: ${err.message || String(err)}`);
          }

          console.log("Loading BlazeFace model from npm package...");
          try {
            detectorRef.current = await blazeface.load({
              maxFaces: 5,
              inputWidth: 128,
              inputHeight: 128,
              iouThreshold: 0.3,
              scoreThreshold: 0.75
            });
            console.log("BlazeFace model loaded successfully");
          } catch (err: any) {
            throw new Error(`BlazeFace 모델 초기화 실패: ${err.message || String(err)}`);
          }
        }

        // 6. 분석 루프 시작
        const loop = async () => {
          if (stopped || !videoRef.current || !canvasRef.current || !detectorRef.current) {
            return;
          }

          if (videoRef.current.readyState === 4) {
            const ctx = canvasRef.current.getContext("2d");
            if (ctx) {
              try {
                ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

                let hasFace = false;

                if (useNativeDetector) {
                  // 브라우저 네이티브 FaceDetector 사용
                  try {
                    // @ts-ignore
                    const faces = await detectorRef.current.detect(videoRef.current);
                    if (faces && faces.length > 0) {
                      hasFace = true;
                      ctx.strokeStyle = "#22c55e";
                      ctx.lineWidth = 3;
                      faces.forEach((face: any) => {
                        const box = face.boundingBox;
                        ctx.strokeRect(box.x, box.y, box.width, box.height);
                      });
                    }
                  } catch (err) {
                    console.error("Native detection error:", err);
                  }
                } else {
                  // TensorFlow.js BlazeFace 사용
                  // @ts-ignore
                  const predictions = await detectorRef.current.estimateFaces(
                    videoRef.current,
                    false
                  );
                  if (predictions && predictions.length > 0) {
                    hasFace = true;
                    ctx.strokeStyle = "#22c55e";
                    ctx.lineWidth = 3;
                    predictions.forEach((prediction: any) => {
                      const start = prediction.topLeft;
                      const end = prediction.bottomRight;
                      const size = [end[0] - start[0], end[1] - start[1]];
                      ctx.strokeRect(start[0], start[1], size[0], size[1]);
                    });
                  }
                }

                // 집중도 계산
                if (hasFace) {
                  setFocus((f) => Math.min(100, f + 3));
                  loseFocusStart.current = null;
                  setShowAlert(false);
                } else {
                  setFocus((f) => Math.max(0, f - 5));
                  if (!loseFocusStart.current) {
                    loseFocusStart.current = Date.now();
                  } else if (Date.now() - loseFocusStart.current > 60000) {
                    setShowAlert(true);
                  }
                }
              } catch (err) {
                console.error("Detection error:", err);
              }
            }
          }

          if (!stopped) {
            rafRef.current = requestAnimationFrame(loop);
          }
        };

        loop();
      } catch (err: any) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        console.error("Initialization error:", err);
        setError(errorMsg);
      }
    }

    init();

    return () => {
      stopped = true;
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };
  }, []);

  return (
    <div className="space-y-4">
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-800 font-semibold">오류 발생</p>
          <p className="text-red-600 text-sm mt-1">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-2 px-3 py-1 bg-red-600 text-white rounded text-sm"
          >
            페이지 새로고침
          </button>
        </div>
      )}

      {showAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="max-w-md w-full mx-4 rounded-xl bg-white p-8 text-center shadow-2xl">
            <h2 className="text-2xl font-bold text-red-600 mb-4">집중하세요!</h2>
            <p className="text-gray-800 text-lg">1분 이상 집중도가 낮게 유지되고 있어요.</p>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-6 mt-6">
        <div className="flex-1">
          <div className="text-sm mb-1">원본(카메라)</div>
          <video
            ref={videoRef}
            width={400}
            height={300}
            autoPlay
            muted
            playsInline
            className="w-full rounded-md border bg-black"
          />
        </div>
        <div className="flex-1">
          <div className="text-sm mb-1">분석(얼굴 인식)</div>
          <canvas
            ref={canvasRef}
            width={400}
            height={300}
            className="w-full rounded-md border bg-black"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2 text-sm text-gray-600">
          <span>집중도 게이지</span>
          <span>{focus}%</span>
        </div>
        <div className="h-3 w-full rounded-full bg-gray-200 overflow-hidden">
          <div
            className="h-full transition-all duration-300"
            style={{
              width: `${focus}%`,
              backgroundColor:
                focus >= 70 ? "#22c55e" : focus >= 30 ? "#f59e0b" : "#ef4444",
            }}
          />
        </div>
      </div>

      {participantStreams.length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-3">참가자 얼굴</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {participantStreams.map((stream, index) => (
              <ParticipantVideo key={index} stream={stream} index={index} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ParticipantVideo({ stream, index }: { stream: MediaStream; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
      videoRef.current.play().catch((err) => {
        console.error("Participant video play error:", err);
      });
    }
    return () => {
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };
  }, [stream]);

  return (
    <div>
      <div className="text-xs mb-1 text-gray-600">참가자 {index + 1}</div>
      <video
        ref={videoRef}
        className="w-full border rounded-md aspect-video bg-gray-100"
        autoPlay
        playsInline
        muted={false}
      />
    </div>
  );
}
