// import { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";

// import {
//   Bot,
//   User,
//   Video,
//   VideoOff,
//   Mic,
//   MicOff,
//   PhoneOff,
//   Clock3,
//   MessageSquareText,
//   Send,
//   ChevronRight,
//   Volume2,
//   Sparkles,
//   LoaderCircle,
//   RefreshCw,
//   ArrowLeft,
// } from "lucide-react";

// // Change this if your backend runs on another URL.
// const API_URL = "http://localhost:8000";

// // IMPORTANT:
// // If your backend mounts the router at /api/v1 instead of
// // /api/v1/voice, change this to `${API_URL}/api/v1/tts`.
// const VOICE_TTS_URL = `${API_URL}/api/v1/voice/tts`;

// const Interview = () => {
//   const navigate = useNavigate();

//   const videoRef = useRef(null);
//   const streamRef = useRef(null);
//   const recognitionRef = useRef(null);
//   const conversationRef = useRef(null);
//   const restartTimerRef = useRef(null);
//   const audioRef = useRef(null);

//   const callActiveRef = useRef(false);
//   const micOnRef = useRef(false);
//   const speakingRef = useRef(false);
//   const answerRef = useRef("");
//   const interviewDataRef = useRef([]);

//   const [questions, setQuestions] = useState([]);
//   const [questionIndex, setQuestionIndex] = useState(0);
//   const [messages, setMessages] = useState([]);
//   const [draft, setDraft] = useState("");
//   const [answerText, setAnswerText] = useState("");
//   const [interimText, setInterimText] = useState("");

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [callActive, setCallActive] = useState(false);
//   const [cameraOn, setCameraOn] = useState(false);
//   const [micOn, setMicOn] = useState(false);
//   const [listening, setListening] = useState(false);
//   const [seconds, setSeconds] = useState(0);
//   const [submitting, setSubmitting] = useState(false);

//   const currentQuestion =
//     questions[questionIndex]?.question ||
//     "Tell me about yourself and your technical background.";

//   const totalQuestions = questions.length;

//   const loadQuestions = () => {
//     setLoading(true);
//     setError("");

//     try {
//       const savedQuestions = sessionStorage.getItem("interviewQuestions");

//       if (!savedQuestions) {
//         throw new Error(
//           "Interview questions not found. Please upload your resume again.",
//         );
//       }

//       const parsedQuestions = JSON.parse(savedQuestions);

//       if (!Array.isArray(parsedQuestions) || !parsedQuestions.length) {
//         throw new Error("No interview questions were generated.");
//       }

//       const validQuestions = parsedQuestions
//         .filter(
//           (item) =>
//             item &&
//             typeof item.question === "string" &&
//             item.question.trim().length > 0,
//         )
//         .slice(0, 10);

//       if (!validQuestions.length) {
//         throw new Error("Generated questions have an invalid format.");
//       }

//       setQuestions(validQuestions);
//       setQuestionIndex(0);

//       interviewDataRef.current = validQuestions.map((item, index) => ({
//         questionNumber: index + 1,
//         question: item.question,
//         topic: item.topic || "",
//         difficulty: item.difficulty || "",
//         reason: item.reason || "",
//         answer: "",
//         answeredAt: null,
//       }));
//     } catch (err) {
//       console.error("Question loading error:", err);
//       setError(err.message || "Unable to load interview questions.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadQuestions();
//   }, []);

//   // --------------------------------------------------
//   // VIDEO
//   // --------------------------------------------------

//   useEffect(() => {
//     if (videoRef.current && streamRef.current) {
//       videoRef.current.srcObject = streamRef.current;

//       videoRef.current.play().catch((err) => {
//         console.warn("Video playback error:", err);
//       });
//     }
//   }, [callActive, cameraOn]);

//   // --------------------------------------------------
//   // AUTO SCROLL CONVERSATION
//   // --------------------------------------------------

//   useEffect(() => {
//     if (conversationRef.current) {
//       conversationRef.current.scrollTo({
//         top: conversationRef.current.scrollHeight,
//         behavior: "smooth",
//       });
//     }
//   }, [messages, answerText, interimText]);

//   // --------------------------------------------------
//   // TIMER
//   // --------------------------------------------------

//   useEffect(() => {
//     if (!callActive) return;

//     const timer = setInterval(() => {
//       setSeconds((prev) => prev + 1);
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [callActive]);

//   // --------------------------------------------------
//   // CLEANUP WHEN COMPONENT UNMOUNTS
//   // --------------------------------------------------

//   useEffect(() => {
//     return () => {
//       callActiveRef.current = false;
//       micOnRef.current = false;
//       speakingRef.current = false;

//       clearTimeout(restartTimerRef.current);

//       if (recognitionRef.current) {
//         recognitionRef.current.onend = null;

//         try {
//           recognitionRef.current.stop();
//         } catch (err) {
//           console.warn(err);
//         }

//         recognitionRef.current = null;
//       }

//       if (audioRef.current) {
//         audioRef.current.pause();
//         audioRef.current.src = "";
//         audioRef.current = null;
//       }

//       if ("speechSynthesis" in window) {
//         window.speechSynthesis.cancel();
//       }

//       streamRef.current?.getTracks().forEach((track) => track.stop());
//       streamRef.current = null;
//     };
//   }, []);

//   // --------------------------------------------------
//   // HELPER FUNCTIONS
//   // --------------------------------------------------

//   const formatTime = (time) => {
//     const minutes = Math.floor(time / 60)
//       .toString()
//       .padStart(2, "0");

//     const secs = (time % 60).toString().padStart(2, "0");

//     return `${minutes}:${secs}`;
//   };

//   const addMessage = (role, text) => {
//     if (!text?.trim()) return;

//     setMessages((prev) => [
//       ...prev,
//       {
//         role,
//         text: text.trim(),
//         time: new Date().toLocaleTimeString([], {
//           hour: "2-digit",
//           minute: "2-digit",
//         }),
//       },
//     ]);
//   };

//   // --------------------------------------------------
//   // STOP AUDIO
//   // --------------------------------------------------

//   const stopAudio = () => {
//     speakingRef.current = false;

//     if (audioRef.current) {
//       audioRef.current.pause();
//       audioRef.current.src = "";
//       audioRef.current = null;
//     }

//     if ("speechSynthesis" in window) {
//       window.speechSynthesis.cancel();
//     }
//   };

//   // --------------------------------------------------
//   // VOCALLAB AI VOICE
//   // --------------------------------------------------

//   const speakQuestion = async (text) => {
//     // Prevent microphone from hearing the AI voice.
//     speakingRef.current = true;
//     stopListening();

//     // Stop any previous audio.
//     if (audioRef.current) {
//       audioRef.current.pause();
//       audioRef.current.src = "";
//       audioRef.current = null;
//     }

//     if ("speechSynthesis" in window) {
//       window.speechSynthesis.cancel();
//     }

//     try {
//       const response = await fetch(VOICE_TTS_URL, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ text }),
//       });

//       if (!response.ok) {
//         throw new Error(`Voice API failed: ${response.status}`);
//       }

//       const contentType = response.headers.get("content-type") || "";
//       let audioUrl = "";

//       // Backend directly returns audio.
//       if (contentType.includes("audio/")) {
//         const audioBlob = await response.blob();
//         audioUrl = URL.createObjectURL(audioBlob);
//       } else {
//         const data = await response.json();

//         if (data.audioUrl || data.url) {
//           audioUrl = data.audioUrl || data.url;
//         } else if (data.audio || data.audioBase64) {
//           const base64 = data.audio || data.audioBase64;
//           const cleanBase64 = base64.includes(",")
//             ? base64.split(",")[1]
//             : base64;

//           const binary = atob(cleanBase64);
//           const bytes = new Uint8Array(binary.length);

//           for (let i = 0; i < binary.length; i++) {
//             bytes[i] = binary.charCodeAt(i);
//           }

//           const audioBlob = new Blob([bytes], {
//             type: data.contentType || "audio/mpeg",
//           });

//           audioUrl = URL.createObjectURL(audioBlob);
//         } else {
//           throw new Error("The voice API did not return audio.");
//         }
//       }

//       const audio = new Audio(audioUrl);
//       audioRef.current = audio;

//       const restartMicrophone = () => {
//         if (audioUrl.startsWith("blob:")) {
//           URL.revokeObjectURL(audioUrl);
//         }

//         if (audioRef.current === audio) {
//           audioRef.current = null;
//         }

//         speakingRef.current = false;

//         // Start listening again after the AI finishes speaking.
//         if (callActiveRef.current && micOnRef.current) {
//           setTimeout(() => {
//             startListening();
//           }, 500);
//         }
//       };

//       audio.onended = restartMicrophone;

//       audio.onerror = () => {
//         console.error("AI audio playback error.");
//         restartMicrophone();
//       };

//       await audio.play();
//     } catch (err) {
//       console.error("VocalLab voice error:", err);

//       speakingRef.current = false;

//       // Browser voice fallback if VocalLab is unavailable.
//       if ("speechSynthesis" in window) {
//         const utterance = new SpeechSynthesisUtterance(text);

//         utterance.lang = "en-IN";
//         utterance.rate = 0.9;
//         utterance.pitch = 1;
//         utterance.volume = 1;

//         utterance.onend = () => {
//           speakingRef.current = false;

//           if (callActiveRef.current && micOnRef.current) {
//             setTimeout(() => startListening(), 500);
//           }
//         };

//         utterance.onerror = () => {
//           speakingRef.current = false;

//           if (callActiveRef.current && micOnRef.current) {
//             startListening();
//           }
//         };

//         speakingRef.current = true;
//         window.speechSynthesis.speak(utterance);
//       } else {
//         setError("AI voice could not be played.");
//         if (callActiveRef.current && micOnRef.current) {
//           startListening();
//         }
//       }
//     }
//   };

//   // --------------------------------------------------
//   // ASK QUESTION
//   // --------------------------------------------------

//   const askQuestion = (index) => {
//     const question = questions[index]?.question;

//     if (!question) return;

//     setQuestionIndex(index);
//     addMessage("ai", question);
//     speakQuestion(question);
//   };

//   // --------------------------------------------------
//   // SAVE ANSWER
//   // --------------------------------------------------

//   const saveAnswerToObject = (index, answer) => {
//     if (!answer?.trim()) return;

//     const existing = interviewDataRef.current[index];

//     if (!existing) return;

//     const previousAnswer = existing.answer || "";

//     interviewDataRef.current[index] = {
//       ...existing,
//       answer: previousAnswer
//         ? `${previousAnswer} ${answer.trim()}`
//         : answer.trim(),
//       answeredAt: new Date().toISOString(),
//     };
//   };

//   const saveCurrentAnswer = () => {
//     const finalAnswer = answerRef.current.trim();

//     if (finalAnswer) {
//       saveAnswerToObject(questionIndex, finalAnswer);
//       addMessage("user", finalAnswer);
//     }

//     answerRef.current = "";
//     setAnswerText("");
//     setInterimText("");
//   };

//   // --------------------------------------------------
//   // START SPEECH RECOGNITION
//   // --------------------------------------------------

//   const startListening = () => {
//     const SpeechRecognition =
//       window.SpeechRecognition || window.webkitSpeechRecognition;

//     if (!SpeechRecognition) {
//       setError(
//         "Speech recognition is not supported. Please use Google Chrome.",
//       );
//       return;
//     }

//     // Do not listen while AI is speaking.
//     if (speakingRef.current) return;

//     if (!callActiveRef.current || !micOnRef.current) return;

//     // Prevent multiple recognition instances.
//     if (recognitionRef.current) return;

//     clearTimeout(restartTimerRef.current);

//     const recognition = new SpeechRecognition();

//     recognition.continuous = true;
//     recognition.interimResults = true;
//     recognition.lang = "en-IN";
//     recognition.maxAlternatives = 1;

//     recognition.onstart = () => {
//       setListening(true);
//       setError("");
//     };

//     recognition.onresult = (event) => {
//       let finalText = "";
//       let temporaryText = "";

//       for (let i = event.resultIndex; i < event.results.length; i++) {
//         const transcript = event.results[i][0].transcript;

//         if (event.results[i].isFinal) {
//           finalText += transcript;
//         } else {
//           temporaryText += transcript;
//         }
//       }

//       if (finalText.trim()) {
//         const updatedAnswer = answerRef.current
//           ? `${answerRef.current} ${finalText.trim()}`
//           : finalText.trim();

//         answerRef.current = updatedAnswer;
//         setAnswerText(updatedAnswer);
//       }

//       setInterimText(temporaryText);
//     };

//     recognition.onerror = (event) => {
//       console.error("Speech recognition error:", event.error);

//       if (
//         event.error === "not-allowed" ||
//         event.error === "service-not-allowed"
//       ) {
//         micOnRef.current = false;
//         setMicOn(false);
//         setListening(false);

//         setError(
//           "Microphone permission denied. Please allow microphone access.",
//         );
//       }

//       // no-speech and network errors are handled by onend.
//     };

//     recognition.onend = () => {
//       if (recognitionRef.current === recognition) {
//         recognitionRef.current = null;
//       }

//       setListening(false);

//       // Chrome can stop recognition automatically.
//       // Restart it if the interview is active and AI is not speaking.
//       if (callActiveRef.current && micOnRef.current && !speakingRef.current) {
//         clearTimeout(restartTimerRef.current);

//         restartTimerRef.current = setTimeout(() => {
//           if (
//             callActiveRef.current &&
//             micOnRef.current &&
//             !speakingRef.current
//           ) {
//             startListening();
//           }
//         }, 700);
//       }
//     };

//     recognitionRef.current = recognition;

//     try {
//       recognition.start();
//     } catch (err) {
//       console.error("Recognition start error:", err);

//       recognitionRef.current = null;

//       // Retry if Chrome is temporarily busy.
//       restartTimerRef.current = setTimeout(() => {
//         if (callActiveRef.current && micOnRef.current && !speakingRef.current) {
//           startListening();
//         }
//       }, 1000);
//     }
//   };

//   // --------------------------------------------------
//   // STOP SPEECH RECOGNITION
//   // --------------------------------------------------

//   const stopListening = () => {
//     clearTimeout(restartTimerRef.current);

//     if (recognitionRef.current) {
//       const recognition = recognitionRef.current;

//       recognition.onend = null;
//       recognition.onerror = null;
//       recognition.onresult = null;

//       recognitionRef.current = null;

//       try {
//         recognition.stop();
//       } catch (err) {
//         console.warn("Recognition stop error:", err);
//       }
//     }

//     setListening(false);
//     setInterimText("");
//   };

//   // --------------------------------------------------
//   // START INTERVIEW CALL
//   // --------------------------------------------------

//   const startCall = async () => {
//     try {
//       setError("");

//       let videoAvailable = false;
//       let audioAvailable = false;

//       const tracks = [];

//       // Request camera.
//       try {
//         const videoStream = await navigator.mediaDevices.getUserMedia({
//           video: true,
//           audio: false,
//         });

//         videoStream.getVideoTracks().forEach((track) => tracks.push(track));

//         videoAvailable = videoStream.getVideoTracks().length > 0;
//       } catch (err) {
//         console.warn("Camera unavailable:", err);
//       }

//       // Request microphone.
//       try {
//         const audioStream = await navigator.mediaDevices.getUserMedia({
//           video: false,
//           audio: true,
//         });

//         audioStream.getAudioTracks().forEach((track) => tracks.push(track));

//         audioAvailable = audioStream.getAudioTracks().length > 0;
//       } catch (err) {
//         console.warn("Microphone unavailable:", err);
//       }

//       streamRef.current = new MediaStream(tracks);

//       callActiveRef.current = true;
//       micOnRef.current = audioAvailable;

//       setCallActive(true);
//       setCameraOn(videoAvailable);
//       setMicOn(audioAvailable);

//       // Ask the first question.
//       if (messages.length === 0) {
//         askQuestion(0);
//       }

//       // Do not start recognition immediately.
//       // speakQuestion will restart it after AI audio finishes.
//       if (!audioAvailable) {
//         setError(
//           "Microphone not found. You can continue by typing your answers.",
//         );
//       }
//     } catch (err) {
//       console.error("Start interview error:", err);

//       callActiveRef.current = true;
//       micOnRef.current = false;

//       setCallActive(true);

//       setError(
//         "Camera or microphone could not start. You can continue with typed answers.",
//       );

//       if (messages.length === 0) {
//         askQuestion(0);
//       }
//     }
//   };

//   // --------------------------------------------------
//   // TOGGLE CAMERA
//   // --------------------------------------------------

//   const toggleCamera = async () => {
//     try {
//       setError("");

//       const existingTracks = streamRef.current?.getVideoTracks() || [];

//       if (cameraOn) {
//         existingTracks.forEach((track) => {
//           track.enabled = false;
//         });

//         setCameraOn(false);
//         return;
//       }

//       if (existingTracks.length > 0) {
//         existingTracks.forEach((track) => {
//           track.enabled = true;
//         });

//         setCameraOn(true);
//         return;
//       }

//       const newStream = await navigator.mediaDevices.getUserMedia({
//         video: true,
//         audio: false,
//       });

//       if (!streamRef.current) {
//         streamRef.current = new MediaStream();
//       }

//       newStream.getVideoTracks().forEach((track) => {
//         streamRef.current.addTrack(track);
//       });

//       setCameraOn(true);
//     } catch (err) {
//       console.error("Camera error:", err);
//       setError("Camera not found or permission denied.");
//     }
//   };

//   // --------------------------------------------------
//   // TOGGLE MICROPHONE
//   // --------------------------------------------------

//   const toggleMic = async () => {
//     try {
//       setError("");

//       if (micOn) {
//         micOnRef.current = false;

//         streamRef.current?.getAudioTracks().forEach((track) => {
//           track.enabled = false;
//         });

//         stopListening();
//         setMicOn(false);
//         return;
//       }

//       const existingTracks = streamRef.current?.getAudioTracks() || [];

//       if (existingTracks.length > 0) {
//         existingTracks.forEach((track) => {
//           track.enabled = true;
//         });

//         micOnRef.current = true;
//         setMicOn(true);

//         if (!speakingRef.current) {
//           startListening();
//         }

//         return;
//       }

//       const newStream = await navigator.mediaDevices.getUserMedia({
//         video: false,
//         audio: true,
//       });

//       if (!streamRef.current) {
//         streamRef.current = new MediaStream();
//       }

//       newStream.getAudioTracks().forEach((track) => {
//         streamRef.current.addTrack(track);
//       });

//       micOnRef.current = true;
//       setMicOn(true);

//       if (!speakingRef.current) {
//         startListening();
//       }
//     } catch (err) {
//       console.error("Microphone error:", err);
//       setError("Microphone not found or permission denied.");
//     }
//   };

//   // --------------------------------------------------
//   // NEXT QUESTION
//   // --------------------------------------------------

//   const nextQuestion = () => {
//     if (!callActiveRef.current || submitting) return;

//     // Stop current recognition before changing question.
//     stopListening();

//     // Save the current answer.
//     saveCurrentAnswer();

//     if (questionIndex >= questions.length - 1) {
//       return;
//     }

//     const nextIndex = questionIndex + 1;
//     askQuestion(nextIndex);
//   };

//   // --------------------------------------------------
//   // SEND TYPED ANSWER
//   // --------------------------------------------------

//   const sendMessage = async (event) => {
//     event.preventDefault();

//     const data = await fetch(
//       `http://localhost:8000/api/v1/mock_interview/EvaluateInterview`,
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         credentials: "include",
//         body: JSON.stringify(draft),
//       },
//     );

//     if (!draft.trim()) return;

//     const answer = draft.trim();

//     saveAnswerToObject(questionIndex, answer);
//     addMessage("user", answer);

//     setDraft("");
//   };

//   // --------------------------------------------------
//   // END CALL
//   // --------------------------------------------------

//   const endCall = (saveAnswer = true) => {
//     if (saveAnswer) {
//       saveCurrentAnswer();
//     }

//     callActiveRef.current = false;
//     micOnRef.current = false;
//     speakingRef.current = false;

//     stopListening();
//     stopAudio();

//     streamRef.current?.getTracks().forEach((track) => {
//       track.stop();
//     });

//     streamRef.current = null;

//     setCallActive(false);
//     setCameraOn(false);
//     setMicOn(false);
//     setInterimText("");
//     setListening(false);
//   };

//   // --------------------------------------------------
//   // SUBMIT INTERVIEW
//   // --------------------------------------------------

//   const submitInterview = async () => {
//     if (submitting) return;

//     // Save the final spoken answer before creating the result.
//     stopListening();
//     saveCurrentAnswer();

//     const finalData = {
//       interviewId: `INT-${Date.now()}`,
//       totalQuestions: questions.length,
//       answeredQuestions: interviewDataRef.current.filter((item) =>
//         item.answer.trim(),
//       ).length,
//       duration: formatTime(seconds),
//       completedAt: new Date().toISOString(),
//       questionsAndAnswers: interviewDataRef.current,
//       conversation: messages,
//     };

//     sessionStorage.setItem("completedInterview", JSON.stringify(finalData));

//     sessionStorage.setItem("interviewTranscript", JSON.stringify(messages));

//     setSubmitting(true);

//     // Stop microphone, camera and audio.
//     endCall(false);

//     // Brief delay so the user can see the loading state.
//     await new Promise((resolve) => setTimeout(resolve, 600));

//     navigate("/Dashboard");
//   };

//   // --------------------------------------------------
//   // LOADING SCREEN
//   // --------------------------------------------------

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#f4f7fc] flex items-center justify-center p-5">
//         <div className="bg-white max-w-md w-full rounded-2xl p-10 text-center shadow-sm border">
//           <LoaderCircle
//             size={48}
//             className="mx-auto text-blue-600 animate-spin"
//           />

//           <h2 className="text-xl font-bold mt-6">Preparing Your Interview</h2>

//           <p className="text-sm text-slate-500 mt-3">
//             Loading your AI-generated questions...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   // --------------------------------------------------
//   // ERROR SCREEN
//   // --------------------------------------------------

//   if (error && questions.length === 0) {
//     return (
//       <div className="min-h-screen bg-[#f4f7fc] flex items-center justify-center p-5">
//         <div className="bg-white max-w-md w-full rounded-2xl p-8 text-center border shadow-sm">
//           <h2 className="text-xl font-bold">Interview Not Ready</h2>

//           <p className="text-red-600 text-sm mt-4">{error}</p>

//           <button
//             onClick={loadQuestions}
//             className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg flex items-center gap-2 mx-auto"
//           >
//             <RefreshCw size={17} />
//             Try Again
//           </button>

//           <button
//             onClick={() => navigate("/")}
//             className="mt-4 text-sm text-slate-600 hover:text-blue-600 flex items-center gap-2 mx-auto"
//           >
//             <ArrowLeft size={16} />
//             Back to Home
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // --------------------------------------------------
//   // MAIN UI
//   // --------------------------------------------------

//   return (
//     <main className="min-h-screen bg-[#f4f7fc] text-slate-800">
//       <header className="bg-white border-b px-5 lg:px-8 py-4">
//         <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-4">
//           <div>
//             <h1 className="text-xl font-bold">MockInterview</h1>

//             <p className="text-xs text-slate-500 mt-1">
//               AI Powered Interview Session
//             </p>
//           </div>

//           <div className="flex items-center gap-5">
//             <div className="flex items-center gap-2 text-sm">
//               <Clock3 size={17} className="text-blue-600" />
//               <span className="font-semibold">{formatTime(seconds)}</span>
//             </div>

//             <div className="w-36 hidden sm:block">
//               <div className="flex justify-between text-xs mb-1">
//                 <span>Progress</span>
//                 <span>
//                   {questionIndex + 1}/{totalQuestions}
//                 </span>
//               </div>

//               <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
//                 <div
//                   className="h-full bg-blue-600 transition-all duration-300"
//                   style={{
//                     width: `${
//                       totalQuestions
//                         ? ((questionIndex + 1) / totalQuestions) * 100
//                         : 0
//                     }%`,
//                   }}
//                 />
//               </div>
//             </div>

//             <span className="text-xs bg-emerald-50 text-emerald-700 px-3 py-2 rounded-full">
//               {callActive ? "Live Session" : "Not Started"}
//             </span>
//           </div>
//         </div>
//       </header>

//       <div className="max-w-[1600px] mx-auto p-4 lg:p-6">
//         <div className="grid grid-cols-1 xl:grid-cols-[1.45fr_1fr] gap-5">
//           {/* LEFT SIDE */}
//           <section className="flex flex-col gap-5">
//             <div>
//               <h2 className="text-lg font-bold">Interview Room</h2>

//               <p className="text-sm text-slate-500 mt-1">
//                 Meet your AI interviewer
//               </p>
//             </div>

//             {/* VIDEO CARDS */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {/* AI INTERVIEWER */}
//               <div className="relative min-h-[300px] bg-[#172033] rounded-2xl flex items-center justify-center overflow-hidden">
//                 <div className="absolute top-4 left-4 text-white text-xs flex items-center gap-2">
//                   <Bot size={16} />
//                   AI Interviewer
//                 </div>

//                 <div className="text-center">
//                   <div className="w-28 h-28 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto">
//                     <Bot size={55} className="text-blue-200" />
//                   </div>

//                   <h3 className="text-white font-semibold mt-5">
//                     AI Interviewer
//                   </h3>

//                   <p className="text-slate-300 text-sm mt-2">
//                     {callActive
//                       ? "Waiting for your response"
//                       : "Ready to begin"}
//                   </p>
//                 </div>

//                 <div className="absolute bottom-4 left-4 text-white text-xs flex gap-2">
//                   <Volume2 size={15} />
//                   AI Interviewer
//                 </div>
//               </div>

//               {/* USER CAMERA */}
//               <div className="relative min-h-[300px] bg-slate-900 rounded-2xl flex items-center justify-center overflow-hidden">
//                 {callActive && cameraOn ? (
//                   <video
//                     ref={videoRef}
//                     autoPlay
//                     muted
//                     playsInline
//                     className="absolute inset-0 w-full h-full object-cover"
//                   />
//                 ) : (
//                   <div className="text-center">
//                     <User size={50} className="text-slate-300 mx-auto" />

//                     <p className="text-white mt-3">
//                       {callActive ? "Your Camera is Off" : "Camera not started"}
//                     </p>
//                   </div>
//                 )}

//                 <div className="absolute top-4 left-4 text-white text-xs flex gap-2">
//                   <User size={15} />
//                   You
//                 </div>
//               </div>
//             </div>

//             {/* CURRENT QUESTION */}
//             <div className="bg-white rounded-2xl border p-6">
//               <div className="flex gap-2 items-center text-blue-600 font-semibold text-sm">
//                 <Sparkles size={17} />
//                 Current Interview Question
//               </div>

//               <h2 className="text-lg font-semibold mt-4 leading-relaxed">
//                 {currentQuestion}
//               </h2>

//               {questions[questionIndex]?.topic && (
//                 <div className="flex gap-2 mt-4">
//                   <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full">
//                     {questions[questionIndex].topic}
//                   </span>

//                   {questions[questionIndex]?.difficulty && (
//                     <span className="text-xs bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full">
//                       {questions[questionIndex].difficulty}
//                     </span>
//                   )}
//                 </div>
//               )}

//               {questions[questionIndex]?.reason && (
//                 <p className="text-sm text-slate-500 mt-3">
//                   Why this question: {questions[questionIndex].reason}
//                 </p>
//               )}

//               <button
//                 onClick={
//                   questionIndex >= questions.length - 1
//                     ? submitInterview
//                     : nextQuestion
//                 }
//                 disabled={!callActive || submitting}
//                 className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-600 disabled:text-slate-300"
//               >
//                 {submitting ? (
//                   <>
//                     <LoaderCircle size={17} className="animate-spin" />
//                     Submitting...
//                   </>
//                 ) : questionIndex >= questions.length - 1 ? (
//                   <>
//                     Submit Interview
//                     <Send size={17} />
//                   </>
//                 ) : (
//                   <>
//                     Next Question
//                     <ChevronRight size={17} />
//                   </>
//                 )}
//               </button>
//             </div>

//             {/* CALL CONTROLS */}
//             <div className="bg-white rounded-2xl border p-5">
//               <div className="flex flex-wrap justify-center items-center gap-4">
//                 <button
//                   onClick={toggleCamera}
//                   disabled={!callActive}
//                   title={cameraOn ? "Turn camera off" : "Turn camera on"}
//                   className="w-14 h-14 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center disabled:opacity-40"
//                 >
//                   {cameraOn ? <Video size={22} /> : <VideoOff size={22} />}
//                 </button>

//                 <button
//                   onClick={toggleMic}
//                   disabled={!callActive}
//                   title={micOn ? "Mute microphone" : "Unmute microphone"}
//                   className="w-14 h-14 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center disabled:opacity-40"
//                 >
//                   {micOn ? <Mic size={22} /> : <MicOff size={22} />}
//                 </button>

//                 {callActive ? (
//                   <button
//                     onClick={endCall}
//                     className="h-14 px-7 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center gap-2 font-semibold"
//                   >
//                     <PhoneOff size={20} />
//                     End Call
//                   </button>
//                 ) : (
//                   <button
//                     onClick={startCall}
//                     className="h-14 px-7 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2 font-semibold"
//                   >
//                     <Video size={20} />
//                     Start Interview
//                   </button>
//                 )}
//               </div>

//               {error && (
//                 <p className="text-center text-red-600 text-sm mt-3">{error}</p>
//               )}
//             </div>
//           </section>

//           {/* RIGHT SIDE: CONVERSATION */}
//           <section className="bg-white rounded-2xl border flex flex-col min-h-[650px] overflow-hidden">
//             <div className="p-5 border-b">
//               <div className="flex items-center justify-between gap-3">
//                 <div>
//                   <div className="flex items-center gap-2">
//                     <MessageSquareText className="text-blue-600" />
//                     <h2 className="font-bold text-lg">Conversation</h2>
//                   </div>

//                   <p className="text-xs text-slate-500 mt-1">
//                     Live interview transcript
//                   </p>
//                 </div>

//                 <span className="text-xs bg-blue-50 text-blue-700 px-3 py-2 rounded-full">
//                   Voice to Text
//                 </span>
//               </div>
//             </div>

//             <div
//               ref={conversationRef}
//               className="flex-1 p-5 overflow-y-auto space-y-5"
//             >
//               {messages.length === 0 && !answerText && !interimText && (
//                 <div className="text-center py-16">
//                   <MessageSquareText
//                     size={35}
//                     className="mx-auto text-blue-600"
//                   />

//                   <h3 className="font-semibold mt-4">
//                     Your conversation starts here
//                   </h3>

//                   <p className="text-sm text-slate-500 mt-2">
//                     Start your interview to begin.
//                   </p>
//                 </div>
//               )}

//               {messages.map((message, index) => (
//                 <div
//                   key={index}
//                   className={`flex gap-3 items-start ${
//                     message.role === "user" ? "flex-row-reverse" : ""
//                   }`}
//                 >
//                   <div className="w-9 h-9 shrink-0 rounded-full bg-blue-50 flex items-center justify-center">
//                     {message.role === "ai" ? (
//                       <Bot size={18} className="text-blue-600" />
//                     ) : (
//                       <User size={18} className="text-slate-700" />
//                     )}
//                   </div>

//                   <div
//                     className={`min-w-0 ${
//                       message.role === "ai"
//                         ? "w-fit max-w-[80%]"
//                         : "max-w-[85%]"
//                     }`}
//                   >
//                     <p className="text-xs font-semibold mb-1">
//                       {message.role === "ai" ? "AI Interviewer" : "You"}

//                       <span className="text-slate-400 font-normal ml-2">
//                         {message.time}
//                       </span>
//                     </p>

//                     <div
//                       className={`inline-block w-fit max-w-full px-4 py-3 rounded-2xl text-sm leading-6 break-words whitespace-pre-wrap ${
//                         message.role === "ai"
//                           ? "bg-slate-100 rounded-tl-sm"
//                           : "bg-blue-600 text-white rounded-tr-sm"
//                       }`}
//                     >
//                       {message.text}
//                     </div>
//                   </div>
//                 </div>
//               ))}

//               {(answerText || interimText) && (
//                 <div className="flex gap-3 flex-row-reverse items-start">
//                   <div className="w-9 h-9 shrink-0 rounded-full bg-blue-50 flex items-center justify-center">
//                     <User size={18} className="text-slate-700" />
//                   </div>

//                   <div className="max-w-[85%] min-w-0">
//                     <p className="text-xs font-semibold mb-1">
//                       You
//                       <span className="text-blue-600 font-normal ml-2">
//                         Live answer
//                       </span>
//                     </p>

//                     <div className="inline-block w-fit max-w-full px-4 py-3 rounded-2xl rounded-tr-sm text-sm leading-6 bg-blue-600 text-white break-words whitespace-pre-wrap">
//                       {answerText}{" "}
//                       <span className="text-blue-100">{interimText}</span>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* MICROPHONE STATUS */}
//             <div className="px-5 py-3 border-t bg-slate-50">
//               <div className="flex items-center gap-2 text-xs text-slate-500">
//                 <span
//                   className={`w-2 h-2 rounded-full ${
//                     callActive && micOn && listening
//                       ? "bg-emerald-500 animate-pulse"
//                       : "bg-slate-300"
//                   }`}
//                 />

//                 {callActive && micOn && listening
//                   ? "Listening continuously... Speak your complete answer."
//                   : callActive && micOn && speakingRef.current
//                     ? "AI interviewer is speaking..."
//                     : callActive && micOn
//                       ? "Starting microphone recognition..."
//                       : "Microphone is not active"}
//               </div>
//             </div>

//             {/* TYPE ANSWER */}
//             <form onSubmit={sendMessage} className="p-4 flex gap-3">
//               <input
//                 type="text"
//                 value={draft}
//                 onChange={(event) => setDraft(event.target.value)}
//                 placeholder="Type your answer here..."
//                 className="flex-1 min-w-0 bg-slate-100 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-200"
//               />

//               <button
//                 type="submit"
//                 disabled={!draft.trim()}
//                 className="w-11 h-11 shrink-0 bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex items-center justify-center disabled:opacity-40"
//               >
//                 <Send size={18} />
//               </button>
//             </form>
//           </section>
//         </div>
//       </div>
//     </main>
//   );
// };

// export default Interview;

// import { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";

// import {
//   Bot,
//   User,
//   Video,
//   VideoOff,
//   Mic,
//   MicOff,
//   PhoneOff,
//   Clock3,
//   MessageSquareText,
//   Send,
//   ChevronRight,
//   Volume2,
//   Sparkles,
//   LoaderCircle,
//   RefreshCw,
//   ArrowLeft,
// } from "lucide-react";

// // Change this if your backend runs on another URL.
// const API_URL = "http://localhost:8000";

// // IMPORTANT:
// // If your backend mounts the router at /api/v1 instead of
// // /api/v1/voice, change this to `${API_URL}/api/v1/tts`.
// const VOICE_TTS_URL = `${API_URL}/api/v1/voice/tts`;

// const Interview = () => {
//   const navigate = useNavigate();

//   const videoRef = useRef(null);
//   const streamRef = useRef(null);
//   const recognitionRef = useRef(null);
//   const conversationRef = useRef(null);
//   const restartTimerRef = useRef(null);
//   const audioRef = useRef(null);

//   const callActiveRef = useRef(false);
//   const micOnRef = useRef(false);
//   const speakingRef = useRef(false);
//   const answerRef = useRef("");
//   const interviewDataRef = useRef([]);

//   const [questions, setQuestions] = useState([]);
//   const [questionIndex, setQuestionIndex] = useState(0);
//   const [messages, setMessages] = useState([]);
//   const [draft, setDraft] = useState("");
//   const [answerText, setAnswerText] = useState("");
//   const [interimText, setInterimText] = useState("");

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [callActive, setCallActive] = useState(false);
//   const [cameraOn, setCameraOn] = useState(false);
//   const [micOn, setMicOn] = useState(false);
//   const [listening, setListening] = useState(false);
//   const [seconds, setSeconds] = useState(0);
//   const [submitting, setSubmitting] = useState(false);

//   const currentQuestion =
//     questions[questionIndex]?.question ||
//     "Tell me about yourself and your technical background.";

//   const totalQuestions = questions.length;

//   const loadQuestions = () => {
//     setLoading(true);
//     setError("");

//     try {
//       const savedQuestions = sessionStorage.getItem("interviewQuestions");

//       if (!savedQuestions) {
//         throw new Error(
//           "Interview questions not found. Please upload your resume again.",
//         );
//       }

//       const parsedQuestions = JSON.parse(savedQuestions);

//       if (!Array.isArray(parsedQuestions) || !parsedQuestions.length) {
//         throw new Error("No interview questions were generated.");
//       }

//       const validQuestions = parsedQuestions
//         .filter(
//           (item) =>
//             item &&
//             typeof item.question === "string" &&
//             item.question.trim().length > 0,
//         )
//         .slice(0, 10);

//       if (!validQuestions.length) {
//         throw new Error("Generated questions have an invalid format.");
//       }

//       setQuestions(validQuestions);
//       setQuestionIndex(0);

//       interviewDataRef.current = validQuestions.map((item, index) => ({
//         questionNumber: index + 1,
//         question: item.question,
//         topic: item.topic || "",
//         difficulty: item.difficulty || "",
//         reason: item.reason || "",
//         answer: "",
//         answeredAt: null,
//       }));
//     } catch (err) {
//       console.error("Question loading error:", err);
//       setError(err.message || "Unable to load interview questions.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadQuestions();
//   }, []);

//   // --------------------------------------------------
//   // VIDEO
//   // --------------------------------------------------

//   useEffect(() => {
//     if (videoRef.current && streamRef.current) {
//       videoRef.current.srcObject = streamRef.current;

//       videoRef.current.play().catch((err) => {
//         console.warn("Video playback error:", err);
//       });
//     }
//   }, [callActive, cameraOn]);

//   // --------------------------------------------------
//   // AUTO SCROLL CONVERSATION
//   // --------------------------------------------------

//   useEffect(() => {
//     if (conversationRef.current) {
//       conversationRef.current.scrollTo({
//         top: conversationRef.current.scrollHeight,
//         behavior: "smooth",
//       });
//     }
//   }, [messages, answerText, interimText]);

//   // --------------------------------------------------
//   // TIMER
//   // --------------------------------------------------

//   useEffect(() => {
//     if (!callActive) return;

//     const timer = setInterval(() => {
//       setSeconds((prev) => prev + 1);
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [callActive]);

//   // --------------------------------------------------
//   // CLEANUP WHEN COMPONENT UNMOUNTS
//   // --------------------------------------------------

//   useEffect(() => {
//     return () => {
//       callActiveRef.current = false;
//       micOnRef.current = false;
//       speakingRef.current = false;

//       clearTimeout(restartTimerRef.current);

//       if (recognitionRef.current) {
//         recognitionRef.current.onend = null;

//         try {
//           recognitionRef.current.stop();
//         } catch (err) {
//           console.warn(err);
//         }

//         recognitionRef.current = null;
//       }

//       if (audioRef.current) {
//         audioRef.current.pause();
//         audioRef.current.src = "";
//         audioRef.current = null;
//       }

//       if ("speechSynthesis" in window) {
//         window.speechSynthesis.cancel();
//       }

//       streamRef.current?.getTracks().forEach((track) => track.stop());
//       streamRef.current = null;
//     };
//   }, []);

//   // --------------------------------------------------
//   // HELPER FUNCTIONS
//   // --------------------------------------------------

//   const formatTime = (time) => {
//     const minutes = Math.floor(time / 60)
//       .toString()
//       .padStart(2, "0");

//     const secs = (time % 60).toString().padStart(2, "0");

//     return `${minutes}:${secs}`;
//   };

//   const addMessage = (role, text) => {
//     if (!text?.trim()) return;

//     setMessages((prev) => [
//       ...prev,
//       {
//         role,
//         text: text.trim(),
//         time: new Date().toLocaleTimeString([], {
//           hour: "2-digit",
//           minute: "2-digit",
//         }),
//       },
//     ]);
//   };

//   // --------------------------------------------------
//   // STOP AUDIO
//   // --------------------------------------------------

//   const stopAudio = () => {
//     speakingRef.current = false;

//     if (audioRef.current) {
//       audioRef.current.pause();
//       audioRef.current.src = "";
//       audioRef.current = null;
//     }

//     if ("speechSynthesis" in window) {
//       window.speechSynthesis.cancel();
//     }
//   };

//   // --------------------------------------------------
//   // VOCALLAB AI VOICE
//   // --------------------------------------------------

//   const speakQuestion = async (text) => {
//     // Prevent microphone from hearing the AI voice.
//     speakingRef.current = true;
//     stopListening();

//     // Stop any previous audio.
//     if (audioRef.current) {
//       audioRef.current.pause();
//       audioRef.current.src = "";
//       audioRef.current = null;
//     }

//     if ("speechSynthesis" in window) {
//       window.speechSynthesis.cancel();
//     }

//     try {
//       const response = await fetch(VOICE_TTS_URL, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ text }),
//       });

//       if (!response.ok) {
//         throw new Error(`Voice API failed: ${response.status}`);
//       }

//       const contentType = response.headers.get("content-type") || "";
//       let audioUrl = "";

//       // Backend directly returns audio.
//       if (contentType.includes("audio/")) {
//         const audioBlob = await response.blob();
//         audioUrl = URL.createObjectURL(audioBlob);
//       } else {
//         const data = await response.json();

//         if (data.audioUrl || data.url) {
//           audioUrl = data.audioUrl || data.url;
//         } else if (data.audio || data.audioBase64) {
//           const base64 = data.audio || data.audioBase64;
//           const cleanBase64 = base64.includes(",")
//             ? base64.split(",")[1]
//             : base64;

//           const binary = atob(cleanBase64);
//           const bytes = new Uint8Array(binary.length);

//           for (let i = 0; i < binary.length; i++) {
//             bytes[i] = binary.charCodeAt(i);
//           }

//           const audioBlob = new Blob([bytes], {
//             type: data.contentType || "audio/mpeg",
//           });

//           audioUrl = URL.createObjectURL(audioBlob);
//         } else {
//           throw new Error("The voice API did not return audio.");
//         }
//       }

//       const audio = new Audio(audioUrl);
//       audioRef.current = audio;

//       const restartMicrophone = () => {
//         if (audioUrl.startsWith("blob:")) {
//           URL.revokeObjectURL(audioUrl);
//         }

//         if (audioRef.current === audio) {
//           audioRef.current = null;
//         }

//         speakingRef.current = false;

//         // Start listening again after the AI finishes speaking.
//         if (callActiveRef.current && micOnRef.current) {
//           setTimeout(() => {
//             startListening();
//           }, 500);
//         }
//       };

//       audio.onended = restartMicrophone;

//       audio.onerror = () => {
//         console.error("AI audio playback error.");
//         restartMicrophone();
//       };

//       await audio.play();
//     } catch (err) {
//       console.error("VocalLab voice error:", err);

//       speakingRef.current = false;

//       // Browser voice fallback if VocalLab is unavailable.
//       if ("speechSynthesis" in window) {
//         const utterance = new SpeechSynthesisUtterance(text);

//         utterance.lang = "en-IN";
//         utterance.rate = 0.9;
//         utterance.pitch = 1;
//         utterance.volume = 1;

//         utterance.onend = () => {
//           speakingRef.current = false;

//           if (callActiveRef.current && micOnRef.current) {
//             setTimeout(() => startListening(), 500);
//           }
//         };

//         utterance.onerror = () => {
//           speakingRef.current = false;

//           if (callActiveRef.current && micOnRef.current) {
//             startListening();
//           }
//         };

//         speakingRef.current = true;
//         window.speechSynthesis.speak(utterance);
//       } else {
//         setError("AI voice could not be played.");
//         if (callActiveRef.current && micOnRef.current) {
//           startListening();
//         }
//       }
//     }
//   };

//   // --------------------------------------------------
//   // ASK QUESTION
//   // --------------------------------------------------

//   const askQuestion = (index) => {
//     const question = questions[index]?.question;

//     if (!question) return;

//     setQuestionIndex(index);
//     addMessage("ai", question);
//     speakQuestion(question);
//   };

//   // --------------------------------------------------
//   // SAVE ANSWER
//   // --------------------------------------------------

//   const saveAnswerToObject = (index, answer) => {
//     if (!answer?.trim()) return;

//     const existing = interviewDataRef.current[index];

//     if (!existing) return;

//     const previousAnswer = existing.answer || "";

//     interviewDataRef.current[index] = {
//       ...existing,
//       answer: previousAnswer
//         ? `${previousAnswer} ${answer.trim()}`
//         : answer.trim(),
//       answeredAt: new Date().toISOString(),
//     };
//   };

//   const saveCurrentAnswer = () => {
//     const finalAnswer = answerRef.current.trim();

//     if (finalAnswer) {
//       saveAnswerToObject(questionIndex, finalAnswer);
//       addMessage("user", finalAnswer);
//     }

//     answerRef.current = "";
//     setAnswerText("");
//     setInterimText("");
//   };

//   // --------------------------------------------------
//   // START SPEECH RECOGNITION
//   // --------------------------------------------------

//   const startListening = () => {
//     const SpeechRecognition =
//       window.SpeechRecognition || window.webkitSpeechRecognition;

//     if (!SpeechRecognition) {
//       setError(
//         "Speech recognition is not supported. Please use Google Chrome.",
//       );
//       return;
//     }

//     // Do not listen while AI is speaking.
//     if (speakingRef.current) return;

//     if (!callActiveRef.current || !micOnRef.current) return;

//     // Prevent multiple recognition instances.
//     if (recognitionRef.current) return;

//     clearTimeout(restartTimerRef.current);

//     const recognition = new SpeechRecognition();

//     recognition.continuous = true;
//     recognition.interimResults = true;
//     recognition.lang = "en-IN";
//     recognition.maxAlternatives = 1;

//     recognition.onstart = () => {
//       setListening(true);
//       setError("");
//     };

//     recognition.onresult = (event) => {
//       let finalText = "";
//       let temporaryText = "";

//       for (let i = event.resultIndex; i < event.results.length; i++) {
//         const transcript = event.results[i][0].transcript;

//         if (event.results[i].isFinal) {
//           finalText += transcript;
//         } else {
//           temporaryText += transcript;
//         }
//       }

//       if (finalText.trim()) {
//         const updatedAnswer = answerRef.current
//           ? `${answerRef.current} ${finalText.trim()}`
//           : finalText.trim();

//         answerRef.current = updatedAnswer;
//         setAnswerText(updatedAnswer);
//       }

//       setInterimText(temporaryText);
//     };

//     recognition.onerror = (event) => {
//       console.error("Speech recognition error:", event.error);

//       if (
//         event.error === "not-allowed" ||
//         event.error === "service-not-allowed"
//       ) {
//         micOnRef.current = false;
//         setMicOn(false);
//         setListening(false);

//         setError(
//           "Microphone permission denied. Please allow microphone access.",
//         );
//       }

//       // no-speech and network errors are handled by onend.
//     };

//     recognition.onend = () => {
//       if (recognitionRef.current === recognition) {
//         recognitionRef.current = null;
//       }

//       setListening(false);

//       // Chrome can stop recognition automatically.
//       // Restart it if the interview is active and AI is not speaking.
//       if (callActiveRef.current && micOnRef.current && !speakingRef.current) {
//         clearTimeout(restartTimerRef.current);

//         restartTimerRef.current = setTimeout(() => {
//           if (
//             callActiveRef.current &&
//             micOnRef.current &&
//             !speakingRef.current
//           ) {
//             startListening();
//           }
//         }, 700);
//       }
//     };

//     recognitionRef.current = recognition;

//     try {
//       recognition.start();
//     } catch (err) {
//       console.error("Recognition start error:", err);

//       recognitionRef.current = null;

//       // Retry if Chrome is temporarily busy.
//       restartTimerRef.current = setTimeout(() => {
//         if (callActiveRef.current && micOnRef.current && !speakingRef.current) {
//           startListening();
//         }
//       }, 1000);
//     }
//   };

//   // --------------------------------------------------
//   // STOP SPEECH RECOGNITION
//   // --------------------------------------------------

//   const stopListening = () => {
//     clearTimeout(restartTimerRef.current);

//     if (recognitionRef.current) {
//       const recognition = recognitionRef.current;

//       recognition.onend = null;
//       recognition.onerror = null;
//       recognition.onresult = null;

//       recognitionRef.current = null;

//       try {
//         recognition.stop();
//       } catch (err) {
//         console.warn("Recognition stop error:", err);
//       }
//     }

//     setListening(false);
//     setInterimText("");
//   };

//   // --------------------------------------------------
//   // START INTERVIEW CALL
//   // --------------------------------------------------

//   const startCall = async () => {
//     try {
//       setError("");

//       let videoAvailable = false;
//       let audioAvailable = false;

//       const tracks = [];

//       // Request camera.
//       try {
//         const videoStream = await navigator.mediaDevices.getUserMedia({
//           video: true,
//           audio: false,
//         });

//         videoStream.getVideoTracks().forEach((track) => tracks.push(track));

//         videoAvailable = videoStream.getVideoTracks().length > 0;
//       } catch (err) {
//         console.warn("Camera unavailable:", err);
//       }

//       // Request microphone.
//       try {
//         const audioStream = await navigator.mediaDevices.getUserMedia({
//           video: false,
//           audio: true,
//         });

//         audioStream.getAudioTracks().forEach((track) => tracks.push(track));

//         audioAvailable = audioStream.getAudioTracks().length > 0;
//       } catch (err) {
//         console.warn("Microphone unavailable:", err);
//       }

//       streamRef.current = new MediaStream(tracks);

//       callActiveRef.current = true;
//       micOnRef.current = audioAvailable;

//       setCallActive(true);
//       setCameraOn(videoAvailable);
//       setMicOn(audioAvailable);

//       // Ask the first question.
//       if (messages.length === 0) {
//         askQuestion(0);
//       }

//       // Do not start recognition immediately.
//       // speakQuestion will restart it after AI audio finishes.
//       if (!audioAvailable) {
//         setError(
//           "Microphone not found. You can continue by typing your answers.",
//         );
//       }
//     } catch (err) {
//       console.error("Start interview error:", err);

//       callActiveRef.current = true;
//       micOnRef.current = false;

//       setCallActive(true);

//       setError(
//         "Camera or microphone could not start. You can continue with typed answers.",
//       );

//       if (messages.length === 0) {
//         askQuestion(0);
//       }
//     }
//   };

//   // --------------------------------------------------
//   // TOGGLE CAMERA
//   // --------------------------------------------------

//   const toggleCamera = async () => {
//     try {
//       setError("");

//       const existingTracks = streamRef.current?.getVideoTracks() || [];

//       if (cameraOn) {
//         existingTracks.forEach((track) => {
//           track.enabled = false;
//         });

//         setCameraOn(false);
//         return;
//       }

//       if (existingTracks.length > 0) {
//         existingTracks.forEach((track) => {
//           track.enabled = true;
//         });

//         setCameraOn(true);
//         return;
//       }

//       const newStream = await navigator.mediaDevices.getUserMedia({
//         video: true,
//         audio: false,
//       });

//       if (!streamRef.current) {
//         streamRef.current = new MediaStream();
//       }

//       newStream.getVideoTracks().forEach((track) => {
//         streamRef.current.addTrack(track);
//       });

//       setCameraOn(true);
//     } catch (err) {
//       console.error("Camera error:", err);
//       setError("Camera not found or permission denied.");
//     }
//   };

//   // --------------------------------------------------
//   // TOGGLE MICROPHONE
//   // --------------------------------------------------

//   const toggleMic = async () => {
//     try {
//       setError("");

//       if (micOn) {
//         micOnRef.current = false;

//         streamRef.current?.getAudioTracks().forEach((track) => {
//           track.enabled = false;
//         });

//         stopListening();
//         setMicOn(false);
//         return;
//       }

//       const existingTracks = streamRef.current?.getAudioTracks() || [];

//       if (existingTracks.length > 0) {
//         existingTracks.forEach((track) => {
//           track.enabled = true;
//         });

//         micOnRef.current = true;
//         setMicOn(true);

//         if (!speakingRef.current) {
//           startListening();
//         }

//         return;
//       }

//       const newStream = await navigator.mediaDevices.getUserMedia({
//         video: false,
//         audio: true,
//       });

//       if (!streamRef.current) {
//         streamRef.current = new MediaStream();
//       }

//       newStream.getAudioTracks().forEach((track) => {
//         streamRef.current.addTrack(track);
//       });

//       micOnRef.current = true;
//       setMicOn(true);

//       if (!speakingRef.current) {
//         startListening();
//       }
//     } catch (err) {
//       console.error("Microphone error:", err);
//       setError("Microphone not found or permission denied.");
//     }
//   };

//   // --------------------------------------------------
//   // NEXT QUESTION
//   // --------------------------------------------------

//   const nextQuestion = () => {
//     if (!callActiveRef.current || submitting) return;

//     // Stop current recognition before changing question.
//     stopListening();

//     // Save the current answer.
//     saveCurrentAnswer();

//     if (questionIndex >= questions.length - 1) {
//       return;
//     }

//     const nextIndex = questionIndex + 1;
//     askQuestion(nextIndex);
//   };

//   // --------------------------------------------------
//   // SEND TYPED ANSWER
//   // --------------------------------------------------

//   const sendMessage = (event) => {
//     event.preventDefault();

//     if (!draft.trim()) return;

//     const answer = draft.trim();

//     // Save the typed answer against the currently displayed question.
//     saveAnswerToObject(questionIndex, answer);
//     addMessage("user", answer);

//     setDraft("");
//   };

//   // --------------------------------------------------
//   // END CALL
//   // --------------------------------------------------

//   const endCall = (saveAnswer = true) => {
//     if (saveAnswer) {
//       saveCurrentAnswer();
//     }

//     callActiveRef.current = false;
//     micOnRef.current = false;
//     speakingRef.current = false;

//     stopListening();
//     stopAudio();

//     streamRef.current?.getTracks().forEach((track) => {
//       track.stop();
//     });

//     streamRef.current = null;

//     setCallActive(false);
//     setCameraOn(false);
//     setMicOn(false);
//     setInterimText("");
//     setListening(false);
//   };

//   // --------------------------------------------------
//   // SUBMIT INTERVIEW
//   // --------------------------------------------------

//   const submitInterview = async () => {
//     if (submitting) return;

//     // Stop speech recognition and save the last spoken answer first.
//     stopListening();
//     saveCurrentAnswer();

//     // Build a snapshot after saveCurrentAnswer has updated the ref.
//     const questionsAndAnswers = interviewDataRef.current.map((item) => ({
//       ...item,
//       answer: (item.answer || "").trim(),
//     }));

//     const finalData = {
//       interviewId: `INT-${Date.now()}`,
//       totalQuestions: questionsAndAnswers.length,
//       answeredQuestions: questionsAndAnswers.filter(
//         (item) => item.answer.length > 0,
//       ).length,
//       duration: formatTime(seconds),
//       completedAt: new Date().toISOString(),
//       questionsAndAnswers,
//       conversation: messages,
//     };

//     setSubmitting(true);
//     setError("");

//     try {
//       const response = await fetch(
//         `${API_URL}/api/v1/mock_interview/EvaluateInterview`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           credentials: "include",
//           body: JSON.stringify({
//             interviewId: finalData.interviewId,
//             totalQuestions: finalData.totalQuestions,
//             answeredQuestions: finalData.answeredQuestions,
//             duration: finalData.duration,
//             questionsAndAnswers: finalData.questionsAndAnswers,
//           }),
//         },
//       );

//       // Read the response safely, including non-JSON error responses.
//       const responseText = await response.text();
//       let result = {};

//       try {
//         result = responseText ? JSON.parse(responseText) : {};
//       } catch {
//         result = { message: responseText };
//       }

//       if (!response.ok) {
//         throw new Error(
//           result.message || result.error || "Interview evaluation failed.",
//         );
//       }

//       // Save both the interview transcript and AI evaluation for the dashboard.
//       sessionStorage.setItem("completedInterview", JSON.stringify(finalData));

//       sessionStorage.setItem("interviewTranscript", JSON.stringify(messages));

//       sessionStorage.setItem("interviewEvaluation", JSON.stringify(result));

//       // Stop camera, microphone and audio only after successful evaluation.
//       endCall(false);
//       navigate("/Dashboard");
//     } catch (err) {
//       console.error("Interview evaluation error:", err);
//       setError(
//         err.message || "Unable to evaluate interview. Please try again.",
//       );
//       setSubmitting(false);
//     }
//   };

//   // --------------------------------------------------
//   // LOADING SCREEN
//   // --------------------------------------------------

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#f4f7fc] flex items-center justify-center p-5">
//         <div className="bg-white max-w-md w-full rounded-2xl p-10 text-center shadow-sm border">
//           <LoaderCircle
//             size={48}
//             className="mx-auto text-blue-600 animate-spin"
//           />

//           <h2 className="text-xl font-bold mt-6">Preparing Your Interview</h2>

//           <p className="text-sm text-slate-500 mt-3">
//             Loading your AI-generated questions...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   // --------------------------------------------------
//   // ERROR SCREEN
//   // --------------------------------------------------

//   if (error && questions.length === 0) {
//     return (
//       <div className="min-h-screen bg-[#f4f7fc] flex items-center justify-center p-5">
//         <div className="bg-white max-w-md w-full rounded-2xl p-8 text-center border shadow-sm">
//           <h2 className="text-xl font-bold">Interview Not Ready</h2>

//           <p className="text-red-600 text-sm mt-4">{error}</p>

//           <button
//             onClick={loadQuestions}
//             className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg flex items-center gap-2 mx-auto"
//           >
//             <RefreshCw size={17} />
//             Try Again
//           </button>

//           <button
//             onClick={() => navigate("/")}
//             className="mt-4 text-sm text-slate-600 hover:text-blue-600 flex items-center gap-2 mx-auto"
//           >
//             <ArrowLeft size={16} />
//             Back to Home
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // --------------------------------------------------
//   // MAIN UI
//   // --------------------------------------------------

//   return (
//     <main className="min-h-screen bg-[#f4f7fc] text-slate-800">
//       <header className="bg-white border-b px-5 lg:px-8 py-4">
//         <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-4">
//           <div>
//             <h1 className="text-xl font-bold">MockInterview</h1>

//             <p className="text-xs text-slate-500 mt-1">
//               AI Powered Interview Session
//             </p>
//           </div>

//           <div className="flex items-center gap-5">
//             <div className="flex items-center gap-2 text-sm">
//               <Clock3 size={17} className="text-blue-600" />
//               <span className="font-semibold">{formatTime(seconds)}</span>
//             </div>

//             <div className="w-36 hidden sm:block">
//               <div className="flex justify-between text-xs mb-1">
//                 <span>Progress</span>
//                 <span>
//                   {questionIndex + 1}/{totalQuestions}
//                 </span>
//               </div>

//               <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
//                 <div
//                   className="h-full bg-blue-600 transition-all duration-300"
//                   style={{
//                     width: `${
//                       totalQuestions
//                         ? ((questionIndex + 1) / totalQuestions) * 100
//                         : 0
//                     }%`,
//                   }}
//                 />
//               </div>
//             </div>

//             <span className="text-xs bg-emerald-50 text-emerald-700 px-3 py-2 rounded-full">
//               {callActive ? "Live Session" : "Not Started"}
//             </span>
//           </div>
//         </div>
//       </header>

//       <div className="max-w-[1600px] mx-auto p-4 lg:p-6">
//         <div className="grid grid-cols-1 xl:grid-cols-[1.45fr_1fr] gap-5">
//           {/* LEFT SIDE */}
//           <section className="flex flex-col gap-5">
//             <div>
//               <h2 className="text-lg font-bold">Interview Room</h2>

//               <p className="text-sm text-slate-500 mt-1">
//                 Meet your AI interviewer
//               </p>
//             </div>

//             {/* VIDEO CARDS */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {/* AI INTERVIEWER */}
//               <div className="relative min-h-[300px] bg-[#172033] rounded-2xl flex items-center justify-center overflow-hidden">
//                 <div className="absolute top-4 left-4 text-white text-xs flex items-center gap-2">
//                   <Bot size={16} />
//                   AI Interviewer
//                 </div>

//                 <div className="text-center">
//                   <div className="w-28 h-28 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto">
//                     <Bot size={55} className="text-blue-200" />
//                   </div>

//                   <h3 className="text-white font-semibold mt-5">
//                     AI Interviewer
//                   </h3>

//                   <p className="text-slate-300 text-sm mt-2">
//                     {callActive
//                       ? "Waiting for your response"
//                       : "Ready to begin"}
//                   </p>
//                 </div>

//                 <div className="absolute bottom-4 left-4 text-white text-xs flex gap-2">
//                   <Volume2 size={15} />
//                   AI Interviewer
//                 </div>
//               </div>

//               {/* USER CAMERA */}
//               <div className="relative min-h-[300px] bg-slate-900 rounded-2xl flex items-center justify-center overflow-hidden">
//                 {callActive && cameraOn ? (
//                   <video
//                     ref={videoRef}
//                     autoPlay
//                     muted
//                     playsInline
//                     className="absolute inset-0 w-full h-full object-cover"
//                   />
//                 ) : (
//                   <div className="text-center">
//                     <User size={50} className="text-slate-300 mx-auto" />

//                     <p className="text-white mt-3">
//                       {callActive ? "Your Camera is Off" : "Camera not started"}
//                     </p>
//                   </div>
//                 )}

//                 <div className="absolute top-4 left-4 text-white text-xs flex gap-2">
//                   <User size={15} />
//                   You
//                 </div>
//               </div>
//             </div>

//             {/* CURRENT QUESTION */}
//             <div className="bg-white rounded-2xl border p-6">
//               <div className="flex gap-2 items-center text-blue-600 font-semibold text-sm">
//                 <Sparkles size={17} />
//                 Current Interview Question
//               </div>

//               <h2 className="text-lg font-semibold mt-4 leading-relaxed">
//                 {currentQuestion}
//               </h2>

//               {questions[questionIndex]?.topic && (
//                 <div className="flex gap-2 mt-4">
//                   <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full">
//                     {questions[questionIndex].topic}
//                   </span>

//                   {questions[questionIndex]?.difficulty && (
//                     <span className="text-xs bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full">
//                       {questions[questionIndex].difficulty}
//                     </span>
//                   )}
//                 </div>
//               )}

//               {questions[questionIndex]?.reason && (
//                 <p className="text-sm text-slate-500 mt-3">
//                   Why this question: {questions[questionIndex].reason}
//                 </p>
//               )}

//               <button
//                 onClick={
//                   questionIndex >= questions.length - 1
//                     ? submitInterview
//                     : nextQuestion
//                 }
//                 disabled={!callActive || submitting}
//                 className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-600 disabled:text-slate-300"
//               >
//                 {submitting ? (
//                   <>
//                     <LoaderCircle size={17} className="animate-spin" />
//                     Submitting...
//                   </>
//                 ) : questionIndex >= questions.length - 1 ? (
//                   <>
//                     Submit Interview
//                     <Send size={17} />
//                   </>
//                 ) : (
//                   <>
//                     Next Question
//                     <ChevronRight size={17} />
//                   </>
//                 )}
//               </button>
//             </div>

//             {/* CALL CONTROLS */}
//             <div className="bg-white rounded-2xl border p-5">
//               <div className="flex flex-wrap justify-center items-center gap-4">
//                 <button
//                   onClick={toggleCamera}
//                   disabled={!callActive}
//                   title={cameraOn ? "Turn camera off" : "Turn camera on"}
//                   className="w-14 h-14 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center disabled:opacity-40"
//                 >
//                   {cameraOn ? <Video size={22} /> : <VideoOff size={22} />}
//                 </button>

//                 <button
//                   onClick={toggleMic}
//                   disabled={!callActive}
//                   title={micOn ? "Mute microphone" : "Unmute microphone"}
//                   className="w-14 h-14 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center disabled:opacity-40"
//                 >
//                   {micOn ? <Mic size={22} /> : <MicOff size={22} />}
//                 </button>

//                 {callActive ? (
//                   <button
//                     onClick={endCall}
//                     className="h-14 px-7 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center gap-2 font-semibold"
//                   >
//                     <PhoneOff size={20} />
//                     End Call
//                   </button>
//                 ) : (
//                   <button
//                     onClick={startCall}
//                     className="h-14 px-7 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2 font-semibold"
//                   >
//                     <Video size={20} />
//                     Start Interview
//                   </button>
//                 )}
//               </div>

//               {error && (
//                 <p className="text-center text-red-600 text-sm mt-3">{error}</p>
//               )}
//             </div>
//           </section>

//           {/* RIGHT SIDE: CONVERSATION */}
//           <section className="bg-white rounded-2xl border flex flex-col min-h-[650px] overflow-hidden">
//             <div className="p-5 border-b">
//               <div className="flex items-center justify-between gap-3">
//                 <div>
//                   <div className="flex items-center gap-2">
//                     <MessageSquareText className="text-blue-600" />
//                     <h2 className="font-bold text-lg">Conversation</h2>
//                   </div>

//                   <p className="text-xs text-slate-500 mt-1">
//                     Live interview transcript
//                   </p>
//                 </div>

//                 <span className="text-xs bg-blue-50 text-blue-700 px-3 py-2 rounded-full">
//                   Voice to Text
//                 </span>
//               </div>
//             </div>

//             <div
//               ref={conversationRef}
//               className="flex-1 p-5 overflow-y-auto space-y-5"
//             >
//               {messages.length === 0 && !answerText && !interimText && (
//                 <div className="text-center py-16">
//                   <MessageSquareText
//                     size={35}
//                     className="mx-auto text-blue-600"
//                   />

//                   <h3 className="font-semibold mt-4">
//                     Your conversation starts here
//                   </h3>

//                   <p className="text-sm text-slate-500 mt-2">
//                     Start your interview to begin.
//                   </p>
//                 </div>
//               )}

//               {messages.map((message, index) => (
//                 <div
//                   key={index}
//                   className={`flex gap-3 items-start ${
//                     message.role === "user" ? "flex-row-reverse" : ""
//                   }`}
//                 >
//                   <div className="w-9 h-9 shrink-0 rounded-full bg-blue-50 flex items-center justify-center">
//                     {message.role === "ai" ? (
//                       <Bot size={18} className="text-blue-600" />
//                     ) : (
//                       <User size={18} className="text-slate-700" />
//                     )}
//                   </div>

//                   <div className="flex-1 min-w-0">
//                     <p
//                       className={`text-xs font-semibold mb-1 ${
//                         message.role === "user" ? "text-right" : "text-left"
//                       }`}
//                     >
//                       {message.role === "ai" ? "AI Interviewer" : "You"}

//                       <span className="text-slate-400 font-normal ml-2">
//                         {message.time}
//                       </span>
//                     </p>

//                     <div
//                       className={`flex ${
//                         message.role === "user"
//                           ? "justify-end"
//                           : "justify-start"
//                       }`}
//                     >
//                       <div
//                         className={`w-fit max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-6 break-words whitespace-pre-wrap ${
//                           message.role === "ai"
//                             ? "bg-slate-100 text-slate-800 rounded-tl-sm"
//                             : "bg-blue-600 text-white rounded-tr-sm"
//                         }`}
//                       >
//                         {message.text}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}

//               {(answerText || interimText) && (
//                 <div className="flex gap-3 flex-row-reverse items-start">
//                   <div className="w-9 h-9 shrink-0 rounded-full bg-blue-50 flex items-center justify-center">
//                     <User size={18} className="text-slate-700" />
//                   </div>

//                   <div className="flex-1 min-w-0">
//                     <p className="text-xs font-semibold mb-1 text-right">
//                       You
//                       <span className="text-blue-600 font-normal ml-2">
//                         Live answer
//                       </span>
//                     </p>

//                     <div className="flex justify-end">
//                       <div className="w-fit max-w-[80%] px-4 py-3 rounded-2xl rounded-tr-sm text-sm leading-6 bg-blue-600 text-white break-words whitespace-pre-wrap">
//                         {answerText}{" "}
//                         <span className="text-blue-100">{interimText}</span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* MICROPHONE STATUS */}
//             <div className="px-5 py-3 border-t bg-slate-50">
//               <div className="flex items-center gap-2 text-xs text-slate-500">
//                 <span
//                   className={`w-2 h-2 rounded-full ${
//                     callActive && micOn && listening
//                       ? "bg-emerald-500 animate-pulse"
//                       : "bg-slate-300"
//                   }`}
//                 />

//                 {callActive && micOn && listening
//                   ? "Listening continuously... Speak your complete answer."
//                   : callActive && micOn && speakingRef.current
//                     ? "AI interviewer is speaking..."
//                     : callActive && micOn
//                       ? "Starting microphone recognition..."
//                       : "Microphone is not active"}
//               </div>
//             </div>

//             {/* TYPE ANSWER */}
//             <form onSubmit={sendMessage} className="p-4 flex gap-3">
//               <input
//                 type="text"
//                 value={draft}
//                 onChange={(event) => setDraft(event.target.value)}
//                 placeholder="Type your answer here..."
//                 className="flex-1 min-w-0 bg-slate-100 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-200"
//               />

//               <button
//                 type="submit"
//                 disabled={!draft.trim()}
//                 className="w-11 h-11 shrink-0 bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex items-center justify-center disabled:opacity-40"
//               >
//                 <Send size={18} />
//               </button>
//             </form>
//           </section>
//         </div>
//       </div>
//     </main>
//   );
// };

// export default Interview;
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Bot,
  User,
  Video,
  VideoOff,
  Mic,
  MicOff,
  PhoneOff,
  Clock3,
  MessageSquareText,
  Send,
  ChevronRight,
  Volume2,
  Sparkles,
  LoaderCircle,
  RefreshCw,
  ArrowLeft,
} from "lucide-react";

// Change this if your backend runs on another URL.
const API_URL =
  "https://ai-intreview-a949n5z11-suvendubehera198-1087s-projects.vercel.app";

// IMPORTANT:
// If your backend mounts the router at /api/v1 instead of
// /api/v1/voice, change this to `${API_URL}/api/v1/tts`.
const VOICE_TTS_URL = `${API_URL}/api/v1/voice/tts`;

const Interview = () => {
  const navigate = useNavigate();

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const recognitionRef = useRef(null);
  const conversationRef = useRef(null);
  const restartTimerRef = useRef(null);
  const audioRef = useRef(null);

  const callActiveRef = useRef(false);
  const micOnRef = useRef(false);
  const speakingRef = useRef(false);
  const answerRef = useRef("");
  const interviewDataRef = useRef([]);

  const [questions, setQuestions] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [answerText, setAnswerText] = useState("");
  const [interimText, setInterimText] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [callActive, setCallActive] = useState(false);
  const [cameraOn, setCameraOn] = useState(false);
  const [micOn, setMicOn] = useState(false);
  const [listening, setListening] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [evaluationModal, setEvaluationModal] = useState(null);

  const currentQuestion =
    questions[questionIndex]?.question ||
    "Tell me about yourself and your technical background.";

  const totalQuestions = questions.length;

  const loadQuestions = () => {
    setLoading(true);
    setError("");

    try {
      const savedQuestions = sessionStorage.getItem("interviewQuestions");

      if (!savedQuestions) {
        throw new Error(
          "Interview questions not found. Please upload your resume again.",
        );
      }

      const parsedQuestions = JSON.parse(savedQuestions);

      if (!Array.isArray(parsedQuestions) || !parsedQuestions.length) {
        throw new Error("No interview questions were generated.");
      }

      const validQuestions = parsedQuestions
        .filter(
          (item) =>
            item &&
            typeof item.question === "string" &&
            item.question.trim().length > 0,
        )
        .slice(0, 10);

      if (!validQuestions.length) {
        throw new Error("Generated questions have an invalid format.");
      }

      setQuestions(validQuestions);
      setQuestionIndex(0);

      interviewDataRef.current = validQuestions.map((item, index) => ({
        questionNumber: index + 1,
        question: item.question,
        topic: item.topic || "",
        difficulty: item.difficulty || "",
        reason: item.reason || "",
        answer: "",
        answeredAt: null,
      }));
    } catch (err) {
      console.error("Question loading error:", err);
      setError(err.message || "Unable to load interview questions.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuestions();
  }, []);

  // --------------------------------------------------
  // VIDEO
  // --------------------------------------------------

  useEffect(() => {
    if (videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;

      videoRef.current.play().catch((err) => {
        console.warn("Video playback error:", err);
      });
    }
  }, [callActive, cameraOn]);

  // --------------------------------------------------
  // AUTO SCROLL CONVERSATION
  // --------------------------------------------------

  useEffect(() => {
    if (conversationRef.current) {
      conversationRef.current.scrollTo({
        top: conversationRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, answerText, interimText]);

  // --------------------------------------------------
  // TIMER
  // --------------------------------------------------

  useEffect(() => {
    if (!callActive) return;

    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [callActive]);

  // --------------------------------------------------
  // CLEANUP WHEN COMPONENT UNMOUNTS
  // --------------------------------------------------

  useEffect(() => {
    return () => {
      callActiveRef.current = false;
      micOnRef.current = false;
      speakingRef.current = false;

      clearTimeout(restartTimerRef.current);

      if (recognitionRef.current) {
        recognitionRef.current.onend = null;

        try {
          recognitionRef.current.stop();
        } catch (err) {
          console.warn(err);
        }

        recognitionRef.current = null;
      }

      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }

      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, []);

  // --------------------------------------------------
  // HELPER FUNCTIONS
  // --------------------------------------------------

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60)
      .toString()
      .padStart(2, "0");

    const secs = (time % 60).toString().padStart(2, "0");

    return `${minutes}:${secs}`;
  };

  const addMessage = (role, text) => {
    if (!text?.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        role,
        text: text.trim(),
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
  };

  // --------------------------------------------------
  // STOP AUDIO
  // --------------------------------------------------

  const stopAudio = () => {
    speakingRef.current = false;

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  // --------------------------------------------------
  // VOCALLAB AI VOICE
  // --------------------------------------------------

  const speakQuestion = async (text) => {
    // Prevent microphone from hearing the AI voice.
    speakingRef.current = true;
    stopListening();

    // Stop any previous audio.
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    try {
      const response = await fetch(VOICE_TTS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error(`Voice API failed: ${response.status}`);
      }

      const contentType = response.headers.get("content-type") || "";
      let audioUrl = "";

      // Backend directly returns audio.
      if (contentType.includes("audio/")) {
        const audioBlob = await response.blob();
        audioUrl = URL.createObjectURL(audioBlob);
      } else {
        const data = await response.json();

        if (data.audioUrl || data.url) {
          audioUrl = data.audioUrl || data.url;
        } else if (data.audio || data.audioBase64) {
          const base64 = data.audio || data.audioBase64;
          const cleanBase64 = base64.includes(",")
            ? base64.split(",")[1]
            : base64;

          const binary = atob(cleanBase64);
          const bytes = new Uint8Array(binary.length);

          for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
          }

          const audioBlob = new Blob([bytes], {
            type: data.contentType || "audio/mpeg",
          });

          audioUrl = URL.createObjectURL(audioBlob);
        } else {
          throw new Error("The voice API did not return audio.");
        }
      }

      const audio = new Audio(audioUrl);
      audioRef.current = audio;

      const restartMicrophone = () => {
        if (audioUrl.startsWith("blob:")) {
          URL.revokeObjectURL(audioUrl);
        }

        if (audioRef.current === audio) {
          audioRef.current = null;
        }

        speakingRef.current = false;

        // Start listening again after the AI finishes speaking.
        if (callActiveRef.current && micOnRef.current) {
          setTimeout(() => {
            startListening();
          }, 500);
        }
      };

      audio.onended = restartMicrophone;

      audio.onerror = () => {
        console.error("AI audio playback error.");
        restartMicrophone();
      };

      await audio.play();
    } catch (err) {
      console.error("VocalLab voice error:", err);

      speakingRef.current = false;

      // Browser voice fallback if VocalLab is unavailable.
      if ("speechSynthesis" in window) {
        const utterance = new SpeechSynthesisUtterance(text);

        utterance.lang = "en-IN";
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 1;

        utterance.onend = () => {
          speakingRef.current = false;

          if (callActiveRef.current && micOnRef.current) {
            setTimeout(() => startListening(), 500);
          }
        };

        utterance.onerror = () => {
          speakingRef.current = false;

          if (callActiveRef.current && micOnRef.current) {
            startListening();
          }
        };

        speakingRef.current = true;
        window.speechSynthesis.speak(utterance);
      } else {
        setError("AI voice could not be played.");
        if (callActiveRef.current && micOnRef.current) {
          startListening();
        }
      }
    }
  };

  // --------------------------------------------------
  // ASK QUESTION
  // --------------------------------------------------

  const askQuestion = (index) => {
    const question = questions[index]?.question;

    if (!question) return;

    setQuestionIndex(index);
    addMessage("ai", question);
    speakQuestion(question);
  };

  // --------------------------------------------------
  // SAVE ANSWER
  // --------------------------------------------------

  const saveAnswerToObject = (index, answer) => {
    if (!answer?.trim()) return;

    const existing = interviewDataRef.current[index];

    if (!existing) return;

    const previousAnswer = existing.answer || "";

    interviewDataRef.current[index] = {
      ...existing,
      answer: previousAnswer
        ? `${previousAnswer} ${answer.trim()}`
        : answer.trim(),
      answeredAt: new Date().toISOString(),
    };
  };

  const saveCurrentAnswer = () => {
    const finalAnswer = answerRef.current.trim();

    if (finalAnswer) {
      saveAnswerToObject(questionIndex, finalAnswer);
      addMessage("user", finalAnswer);
    }

    answerRef.current = "";
    setAnswerText("");
    setInterimText("");

    return finalAnswer;
  };

  // --------------------------------------------------
  // START SPEECH RECOGNITION
  // --------------------------------------------------

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError(
        "Speech recognition is not supported. Please use Google Chrome.",
      );
      return;
    }

    // Do not listen while AI is speaking.
    if (speakingRef.current) return;

    if (!callActiveRef.current || !micOnRef.current) return;

    // Prevent multiple recognition instances.
    if (recognitionRef.current) return;

    clearTimeout(restartTimerRef.current);

    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-IN";
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setListening(true);
      setError("");
    };

    recognition.onresult = (event) => {
      let finalText = "";
      let temporaryText = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          finalText += transcript;
        } else {
          temporaryText += transcript;
        }
      }

      if (finalText.trim()) {
        const updatedAnswer = answerRef.current
          ? `${answerRef.current} ${finalText.trim()}`
          : finalText.trim();

        answerRef.current = updatedAnswer;
        setAnswerText(updatedAnswer);
      }

      setInterimText(temporaryText);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);

      if (
        event.error === "not-allowed" ||
        event.error === "service-not-allowed"
      ) {
        micOnRef.current = false;
        setMicOn(false);
        setListening(false);

        setError(
          "Microphone permission denied. Please allow microphone access.",
        );
      }

      // no-speech and network errors are handled by onend.
    };

    recognition.onend = () => {
      if (recognitionRef.current === recognition) {
        recognitionRef.current = null;
      }

      setListening(false);

      // Chrome can stop recognition automatically.
      // Restart it if the interview is active and AI is not speaking.
      if (callActiveRef.current && micOnRef.current && !speakingRef.current) {
        clearTimeout(restartTimerRef.current);

        restartTimerRef.current = setTimeout(() => {
          if (
            callActiveRef.current &&
            micOnRef.current &&
            !speakingRef.current
          ) {
            startListening();
          }
        }, 700);
      }
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch (err) {
      console.error("Recognition start error:", err);

      recognitionRef.current = null;

      // Retry if Chrome is temporarily busy.
      restartTimerRef.current = setTimeout(() => {
        if (callActiveRef.current && micOnRef.current && !speakingRef.current) {
          startListening();
        }
      }, 1000);
    }
  };

  // --------------------------------------------------
  // STOP SPEECH RECOGNITION
  // --------------------------------------------------

  const stopListening = () => {
    clearTimeout(restartTimerRef.current);

    if (recognitionRef.current) {
      const recognition = recognitionRef.current;

      recognition.onend = null;
      recognition.onerror = null;
      recognition.onresult = null;

      recognitionRef.current = null;

      try {
        recognition.stop();
      } catch (err) {
        console.warn("Recognition stop error:", err);
      }
    }

    setListening(false);
    setInterimText("");
  };

  // --------------------------------------------------
  // START INTERVIEW CALL
  // --------------------------------------------------

  const startCall = async () => {
    try {
      setError("");

      let videoAvailable = false;
      let audioAvailable = false;

      const tracks = [];

      // Request camera.
      try {
        const videoStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });

        videoStream.getVideoTracks().forEach((track) => tracks.push(track));

        videoAvailable = videoStream.getVideoTracks().length > 0;
      } catch (err) {
        console.warn("Camera unavailable:", err);
      }

      // Request microphone.
      try {
        const audioStream = await navigator.mediaDevices.getUserMedia({
          video: false,
          audio: true,
        });

        audioStream.getAudioTracks().forEach((track) => tracks.push(track));

        audioAvailable = audioStream.getAudioTracks().length > 0;
      } catch (err) {
        console.warn("Microphone unavailable:", err);
      }

      streamRef.current = new MediaStream(tracks);

      callActiveRef.current = true;
      micOnRef.current = audioAvailable;

      setCallActive(true);
      setCameraOn(videoAvailable);
      setMicOn(audioAvailable);

      // Ask the first question.
      if (messages.length === 0) {
        askQuestion(0);
      }

      // Do not start recognition immediately.
      // speakQuestion will restart it after AI audio finishes.
      if (!audioAvailable) {
        setError(
          "Microphone not found. You can continue by typing your answers.",
        );
      }
    } catch (err) {
      console.error("Start interview error:", err);

      callActiveRef.current = true;
      micOnRef.current = false;

      setCallActive(true);

      setError(
        "Camera or microphone could not start. You can continue with typed answers.",
      );

      if (messages.length === 0) {
        askQuestion(0);
      }
    }
  };

  // --------------------------------------------------
  // TOGGLE CAMERA
  // --------------------------------------------------

  const toggleCamera = async () => {
    try {
      setError("");

      const existingTracks = streamRef.current?.getVideoTracks() || [];

      if (cameraOn) {
        existingTracks.forEach((track) => {
          track.enabled = false;
        });

        setCameraOn(false);
        return;
      }

      if (existingTracks.length > 0) {
        existingTracks.forEach((track) => {
          track.enabled = true;
        });

        setCameraOn(true);
        return;
      }

      const newStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });

      if (!streamRef.current) {
        streamRef.current = new MediaStream();
      }

      newStream.getVideoTracks().forEach((track) => {
        streamRef.current.addTrack(track);
      });

      setCameraOn(true);
    } catch (err) {
      console.error("Camera error:", err);
      setError("Camera not found or permission denied.");
    }
  };

  // --------------------------------------------------
  // TOGGLE MICROPHONE
  // --------------------------------------------------

  const toggleMic = async () => {
    try {
      setError("");

      if (micOn) {
        micOnRef.current = false;

        streamRef.current?.getAudioTracks().forEach((track) => {
          track.enabled = false;
        });

        stopListening();
        setMicOn(false);
        return;
      }

      const existingTracks = streamRef.current?.getAudioTracks() || [];

      if (existingTracks.length > 0) {
        existingTracks.forEach((track) => {
          track.enabled = true;
        });

        micOnRef.current = true;
        setMicOn(true);

        if (!speakingRef.current) {
          startListening();
        }

        return;
      }

      const newStream = await navigator.mediaDevices.getUserMedia({
        video: false,
        audio: true,
      });

      if (!streamRef.current) {
        streamRef.current = new MediaStream();
      }

      newStream.getAudioTracks().forEach((track) => {
        streamRef.current.addTrack(track);
      });

      micOnRef.current = true;
      setMicOn(true);

      if (!speakingRef.current) {
        startListening();
      }
    } catch (err) {
      console.error("Microphone error:", err);
      setError("Microphone not found or permission denied.");
    }
  };

  // --------------------------------------------------
  // NEXT QUESTION
  // --------------------------------------------------

  const nextQuestion = () => {
    if (!callActiveRef.current || submitting) return;

    // Stop current recognition before changing question.
    stopListening();

    // Save the current answer.
    saveCurrentAnswer();

    if (questionIndex >= questions.length - 1) {
      return;
    }

    const nextIndex = questionIndex + 1;
    askQuestion(nextIndex);
  };

  // --------------------------------------------------
  // SEND TYPED ANSWER
  // --------------------------------------------------

  const sendMessage = (event) => {
    event.preventDefault();

    if (!draft.trim()) return;

    const answer = draft.trim();

    // Save the typed answer against the currently displayed question.
    saveAnswerToObject(questionIndex, answer);
    addMessage("user", answer);

    setDraft("");
  };

  // --------------------------------------------------
  // END CALL
  // --------------------------------------------------

  const endCall = (saveAnswer = true) => {
    if (saveAnswer) {
      saveCurrentAnswer();
    }

    callActiveRef.current = false;
    micOnRef.current = false;
    speakingRef.current = false;

    stopListening();
    stopAudio();

    streamRef.current?.getTracks().forEach((track) => {
      track.stop();
    });

    streamRef.current = null;

    setCallActive(false);
    setCameraOn(false);
    setMicOn(false);
    setInterimText("");
    setListening(false);
  };

  // --------------------------------------------------
  // SUBMIT INTERVIEW
  // --------------------------------------------------

  const submitInterview = async () => {
    if (submitting) return;

    stopListening();
    const lastSpokenAnswer = saveCurrentAnswer();

    const questionsAndAnswers = interviewDataRef.current.map((item) => ({
      ...item,
      answer: (item.answer || "").trim(),
    }));

    const conversationSnapshot = lastSpokenAnswer
      ? [
          ...messages,
          {
            role: "user",
            text: lastSpokenAnswer,
            time: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
          },
        ]
      : [...messages];

    const finalData = {
      interviewId: `INT-${Date.now()}`,
      totalQuestions: questionsAndAnswers.length,
      answeredQuestions: questionsAndAnswers.filter(
        (item) => item.answer.length > 0,
      ).length,
      duration: formatTime(seconds),
      completedAt: new Date().toISOString(),
      questionsAndAnswers,
      conversation: conversationSnapshot,
    };

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/api/v1/mock_interview/EvaluateInterview`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(finalData),
        },
      );

      const responseText = await response.text();
      let result = {};

      try {
        result = responseText ? JSON.parse(responseText) : {};
      } catch {
        result = { message: responseText };
      }

      if (!response.ok) {
        throw new Error(
          result.message || result.error || "Interview evaluation failed.",
        );
      }

      const findScore = (value) => {
        if (!value || typeof value !== "object") return null;

        const scoreKeys = [
          "overallScore",
          "overall_score",
          "score",
          "percentage",
        ];
        for (const key of scoreKeys) {
          if (
            value[key] !== undefined &&
            value[key] !== null &&
            value[key] !== ""
          ) {
            return value[key];
          }
        }

        for (const nestedValue of Object.values(value)) {
          if (nestedValue && typeof nestedValue === "object") {
            const nestedScore = findScore(nestedValue);
            if (nestedScore !== null) return nestedScore;
          }
        }

        return null;
      };

      let rawScore = findScore(result);
      if (rawScore === null) {
        const scoreMatch = responseText.match(
          /overall\s*score\s*[:=-]\s*(\d+(?:\.\d+)?\s*%?)/i,
        );
        rawScore = scoreMatch ? scoreMatch[1].trim() : "Not provided";
      }

      const score =
        rawScore === "Not provided" || String(rawScore).includes("%")
          ? String(rawScore)
          : `${rawScore}%`;

      const evaluationSummary = {
        score,
        totalQuestions: finalData.totalQuestions,
        answeredQuestions: finalData.answeredQuestions,
        duration: finalData.duration,
      };

      const completeResult = {
        interview: finalData,
        evaluation: result,
        summary: evaluationSummary,
      };

      sessionStorage.setItem("completedInterview", JSON.stringify(finalData));
      sessionStorage.setItem(
        "interviewTranscript",
        JSON.stringify(conversationSnapshot),
      );
      sessionStorage.setItem("interviewEvaluation", JSON.stringify(result));
      sessionStorage.setItem(
        "interviewResultData",
        JSON.stringify(completeResult),
      );

      console.log(
        "========== COMPLETE INTERVIEW DATA ==========",
        completeResult,
      );
      console.log("========== EVALUATION API RESPONSE ==========", result);
      console.log(
        "========== QUESTIONS AND ANSWERS ==========",
        questionsAndAnswers,
      );
      console.log(
        "========== CONVERSATION TRANSCRIPT ==========",
        conversationSnapshot,
      );
      console.log(
        "========== EVALUATION SUMMARY ==========",
        evaluationSummary,
      );

      endCall(false);
      setEvaluationModal(evaluationSummary);
    } catch (err) {
      console.error("Interview evaluation error:", err);
      setError(
        err.message || "Unable to evaluate interview. Please try again.",
      );
      setSubmitting(false);
    }
  };

  // --------------------------------------------------
  // LOADING SCREEN
  // --------------------------------------------------

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f4f7fc] flex items-center justify-center p-5">
        <div className="bg-white max-w-md w-full rounded-2xl p-10 text-center shadow-sm border">
          <LoaderCircle
            size={48}
            className="mx-auto text-blue-600 animate-spin"
          />

          <h2 className="text-xl font-bold mt-6">Preparing Your Interview</h2>

          <p className="text-sm text-slate-500 mt-3">
            Loading your AI-generated questions...
          </p>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // ERROR SCREEN
  // --------------------------------------------------

  if (error && questions.length === 0) {
    return (
      <div className="min-h-screen bg-[#f4f7fc] flex items-center justify-center p-5">
        <div className="bg-white max-w-md w-full rounded-2xl p-8 text-center border shadow-sm">
          <h2 className="text-xl font-bold">Interview Not Ready</h2>

          <p className="text-red-600 text-sm mt-4">{error}</p>

          <button
            onClick={loadQuestions}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg flex items-center gap-2 mx-auto"
          >
            <RefreshCw size={17} />
            Try Again
          </button>

          <button
            onClick={() => navigate("/")}
            className="mt-4 text-sm text-slate-600 hover:text-blue-600 flex items-center gap-2 mx-auto"
          >
            <ArrowLeft size={16} />
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // MAIN UI
  // --------------------------------------------------

  return (
    <main className="min-h-screen bg-[#f4f7fc] text-slate-800">
      <header className="bg-white border-b px-5 lg:px-8 py-4">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">MockInterview</h1>

            <p className="text-xs text-slate-500 mt-1">
              AI Powered Interview Session
            </p>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2 text-sm">
              <Clock3 size={17} className="text-blue-600" />
              <span className="font-semibold">{formatTime(seconds)}</span>
            </div>

            <div className="w-36 hidden sm:block">
              <div className="flex justify-between text-xs mb-1">
                <span>Progress</span>
                <span>
                  {questionIndex + 1}/{totalQuestions}
                </span>
              </div>

              <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all duration-300"
                  style={{
                    width: `${
                      totalQuestions
                        ? ((questionIndex + 1) / totalQuestions) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>

            <span className="text-xs bg-emerald-50 text-emerald-700 px-3 py-2 rounded-full">
              {callActive ? "Live Session" : "Not Started"}
            </span>
          </div>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto p-4 lg:p-6">
        <div className="grid grid-cols-1 xl:grid-cols-[1.45fr_1fr] gap-5">
          {/* LEFT SIDE */}
          <section className="flex flex-col gap-5">
            <div>
              <h2 className="text-lg font-bold">Interview Room</h2>

              <p className="text-sm text-slate-500 mt-1">
                Meet your AI interviewer
              </p>
            </div>

            {/* VIDEO CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* AI INTERVIEWER */}
              <div className="relative min-h-[300px] bg-[#172033] rounded-2xl flex items-center justify-center overflow-hidden">
                <div className="absolute top-4 left-4 text-white text-xs flex items-center gap-2">
                  <Bot size={16} />
                  AI Interviewer
                </div>

                <div className="text-center">
                  <div className="w-28 h-28 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto">
                    <Bot size={55} className="text-blue-200" />
                  </div>

                  <h3 className="text-white font-semibold mt-5">
                    AI Interviewer
                  </h3>

                  <p className="text-slate-300 text-sm mt-2">
                    {callActive
                      ? "Waiting for your response"
                      : "Ready to begin"}
                  </p>
                </div>

                <div className="absolute bottom-4 left-4 text-white text-xs flex gap-2">
                  <Volume2 size={15} />
                  AI Interviewer
                </div>
              </div>

              {/* USER CAMERA */}
              <div className="relative min-h-[300px] bg-slate-900 rounded-2xl flex items-center justify-center overflow-hidden">
                {callActive && cameraOn ? (
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center">
                    <User size={50} className="text-slate-300 mx-auto" />

                    <p className="text-white mt-3">
                      {callActive ? "Your Camera is Off" : "Camera not started"}
                    </p>
                  </div>
                )}

                <div className="absolute top-4 left-4 text-white text-xs flex gap-2">
                  <User size={15} />
                  You
                </div>
              </div>
            </div>

            {/* CURRENT QUESTION */}
            <div className="bg-white rounded-2xl border p-6">
              <div className="flex gap-2 items-center text-blue-600 font-semibold text-sm">
                <Sparkles size={17} />
                Current Interview Question
              </div>

              <h2 className="text-lg font-semibold mt-4 leading-relaxed">
                {currentQuestion}
              </h2>

              {questions[questionIndex]?.topic && (
                <div className="flex gap-2 mt-4">
                  <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full">
                    {questions[questionIndex].topic}
                  </span>

                  {questions[questionIndex]?.difficulty && (
                    <span className="text-xs bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full">
                      {questions[questionIndex].difficulty}
                    </span>
                  )}
                </div>
              )}

              {questions[questionIndex]?.reason && (
                <p className="text-sm text-slate-500 mt-3">
                  Why this question: {questions[questionIndex].reason}
                </p>
              )}

              <button
                onClick={
                  questionIndex >= questions.length - 1
                    ? submitInterview
                    : nextQuestion
                }
                disabled={!callActive || submitting}
                className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-600 disabled:text-slate-300"
              >
                {submitting ? (
                  <>
                    <LoaderCircle size={17} className="animate-spin" />
                    Submitting...
                  </>
                ) : questionIndex >= questions.length - 1 ? (
                  <>
                    Submit Interview
                    <Send size={17} />
                  </>
                ) : (
                  <>
                    Next Question
                    <ChevronRight size={17} />
                  </>
                )}
              </button>
            </div>

            {/* CALL CONTROLS */}
            <div className="bg-white rounded-2xl border p-5">
              <div className="flex flex-wrap justify-center items-center gap-4">
                <button
                  onClick={toggleCamera}
                  disabled={!callActive}
                  title={cameraOn ? "Turn camera off" : "Turn camera on"}
                  className="w-14 h-14 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center disabled:opacity-40"
                >
                  {cameraOn ? <Video size={22} /> : <VideoOff size={22} />}
                </button>

                <button
                  onClick={toggleMic}
                  disabled={!callActive}
                  title={micOn ? "Mute microphone" : "Unmute microphone"}
                  className="w-14 h-14 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center disabled:opacity-40"
                >
                  {micOn ? <Mic size={22} /> : <MicOff size={22} />}
                </button>

                {callActive ? (
                  <button
                    onClick={endCall}
                    className="h-14 px-7 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center gap-2 font-semibold"
                  >
                    <PhoneOff size={20} />
                    End Call
                  </button>
                ) : (
                  <button
                    onClick={startCall}
                    className="h-14 px-7 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2 font-semibold"
                  >
                    <Video size={20} />
                    Start Interview
                  </button>
                )}
              </div>

              {error && (
                <p className="text-center text-red-600 text-sm mt-3">{error}</p>
              )}
            </div>
          </section>

          {/* RIGHT SIDE: CONVERSATION */}
          <section className="bg-white rounded-2xl border flex flex-col min-h-[650px] overflow-hidden">
            <div className="p-5 border-b">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <MessageSquareText className="text-blue-600" />
                    <h2 className="font-bold text-lg">Conversation</h2>
                  </div>

                  <p className="text-xs text-slate-500 mt-1">
                    Live interview transcript
                  </p>
                </div>

                <span className="text-xs bg-blue-50 text-blue-700 px-3 py-2 rounded-full">
                  Voice to Text
                </span>
              </div>
            </div>

            <div
              ref={conversationRef}
              className="flex-1 p-5 overflow-y-auto space-y-5"
            >
              {messages.length === 0 && !answerText && !interimText && (
                <div className="text-center py-16">
                  <MessageSquareText
                    size={35}
                    className="mx-auto text-blue-600"
                  />

                  <h3 className="font-semibold mt-4">
                    Your conversation starts here
                  </h3>

                  <p className="text-sm text-slate-500 mt-2">
                    Start your interview to begin.
                  </p>
                </div>
              )}

              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-3 items-start ${
                    message.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div className="w-9 h-9 shrink-0 rounded-full bg-blue-50 flex items-center justify-center">
                    {message.role === "ai" ? (
                      <Bot size={18} className="text-blue-600" />
                    ) : (
                      <User size={18} className="text-slate-700" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-xs font-semibold mb-1 ${
                        message.role === "user" ? "text-right" : "text-left"
                      }`}
                    >
                      {message.role === "ai" ? "AI Interviewer" : "You"}

                      <span className="text-slate-400 font-normal ml-2">
                        {message.time}
                      </span>
                    </p>

                    <div
                      className={`flex ${
                        message.role === "user"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div
                        className={`w-fit max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-6 break-words whitespace-pre-wrap ${
                          message.role === "ai"
                            ? "bg-slate-100 text-slate-800 rounded-tl-sm"
                            : "bg-blue-600 text-white rounded-tr-sm"
                        }`}
                      >
                        {message.text}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {(answerText || interimText) && (
                <div className="flex gap-3 flex-row-reverse items-start">
                  <div className="w-9 h-9 shrink-0 rounded-full bg-blue-50 flex items-center justify-center">
                    <User size={18} className="text-slate-700" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold mb-1 text-right">
                      You
                      <span className="text-blue-600 font-normal ml-2">
                        Live answer
                      </span>
                    </p>

                    <div className="flex justify-end">
                      <div className="w-fit max-w-[80%] px-4 py-3 rounded-2xl rounded-tr-sm text-sm leading-6 bg-blue-600 text-white break-words whitespace-pre-wrap">
                        {answerText}{" "}
                        <span className="text-blue-100">{interimText}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* MICROPHONE STATUS */}
            <div className="px-5 py-3 border-t bg-slate-50">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span
                  className={`w-2 h-2 rounded-full ${
                    callActive && micOn && listening
                      ? "bg-emerald-500 animate-pulse"
                      : "bg-slate-300"
                  }`}
                />

                {callActive && micOn && listening
                  ? "Listening continuously... Speak your complete answer."
                  : callActive && micOn && speakingRef.current
                    ? "AI interviewer is speaking..."
                    : callActive && micOn
                      ? "Starting microphone recognition..."
                      : "Microphone is not active"}
              </div>
            </div>

            {/* TYPE ANSWER */}
            <form onSubmit={sendMessage} className="p-4 flex gap-3">
              <input
                type="text"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Type your answer here..."
                className="flex-1 min-w-0 bg-slate-100 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-200"
              />

              <button
                type="submit"
                disabled={!draft.trim()}
                className="w-11 h-11 shrink-0 bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex items-center justify-center disabled:opacity-40"
              >
                <Send size={18} />
              </button>
            </form>
          </section>
        </div>
      </div>

      {evaluationModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Sparkles size={32} />
            </div>

            <h2 className="mt-5 text-center text-2xl font-bold text-slate-900">
              Interview Evaluation Complete!
            </h2>
            <p className="mt-2 text-center text-sm text-slate-500">
              Here is your interview performance summary.
            </p>

            <div className="mt-6 rounded-2xl bg-blue-50 px-5 py-5 text-center">
              <p className="text-sm font-medium text-blue-700">
                Your Overall Score
              </p>
              <p className="mt-2 text-5xl font-extrabold text-blue-700">
                {evaluationModal.score}
              </p>
            </div>

            <div className="mt-5 space-y-3 rounded-2xl border border-slate-200 p-4">
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-slate-500">Total Questions</span>
                <strong className="text-slate-900">
                  {evaluationModal.totalQuestions}
                </strong>
              </div>
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-slate-500">Answered Questions</span>
                <strong className="text-slate-900">
                  {evaluationModal.answeredQuestions}
                </strong>
              </div>
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-slate-500">Duration</span>
                <strong className="text-slate-900">
                  {evaluationModal.duration}
                </strong>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate("/Dashboard")}
              className="mt-6 w-full rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              OK, Go to Dashboard
            </button>
          </div>
        </div>
      )}
    </main>
  );
};

export default Interview;
