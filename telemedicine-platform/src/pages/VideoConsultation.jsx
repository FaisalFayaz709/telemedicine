import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { socketService } from '../services/socket';
import { toast } from 'react-toastify';

const VideoConsultation = () => {
  const { appointmentId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isConnected, setIsConnected] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const peerConnection = useRef(null);

  useEffect(() => {
    initializeVideo();
    return () => {
      cleanup();
    };
  }, []);

  const initializeVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
      setupWebRTC(stream);
    } catch (error) {
      toast.error('Failed to access camera and microphone');
      navigate('/appointments');
    }
  };

  const setupWebRTC = (stream) => {
    const configuration = {
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
      ],
    };

    peerConnection.current = new RTCPeerConnection(configuration);
    stream.getTracks().forEach((track) => {
      peerConnection.current.addTrack(track, stream);
    });

    peerConnection.current.ontrack = (event) => {
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = event.streams[0];
      }
    };

    peerConnection.current.onicecandidate = (event) => {
      if (event.candidate) {
        socketService.sendSignal(appointmentId, {
          type: 'candidate',
          candidate: event.candidate,
        });
      }
    };

    socketService.connect();
    socketService.joinRoom(appointmentId);

    socketService.onSignal(async (data) => {
      if (data.type === 'offer') {
        await peerConnection.current.setRemoteDescription(
          new RTCSessionDescription(data)
        );
        const answer = await peerConnection.current.createAnswer();
        await peerConnection.current.setLocalDescription(answer);
        socketService.sendSignal(appointmentId, answer);
      } else if (data.type === 'answer') {
        await peerConnection.current.setRemoteDescription(
          new RTCSessionDescription(data)
        );
      } else if (data.type === 'candidate') {
        await peerConnection.current.addIceCandidate(
          new RTCIceCandidate(data.candidate)
        );
      }
    });

    socketService.onUserJoined(async (userId) => {
      if (user.role === 'doctor') {
        const offer = await peerConnection.current.createOffer();
        await peerConnection.current.setLocalDescription(offer);
        socketService.sendSignal(appointmentId, offer);
      }
    });

    setIsConnected(true);
  };

  const cleanup = () => {
    if (peerConnection.current) {
      peerConnection.current.close();
    }
    socketService.disconnect();
    if (localVideoRef.current?.srcObject) {
      localVideoRef.current.srcObject.getTracks().forEach((track) => track.stop());
    }
  };

  const toggleMute = () => {
    if (localVideoRef.current?.srcObject) {
      const audioTrack = localVideoRef.current.srcObject.getAudioTracks()[0];
      audioTrack.enabled = !audioTrack.enabled;
      setIsMuted(!isMuted);
    }
  };

  const toggleVideo = () => {
    if (localVideoRef.current?.srcObject) {
      const videoTrack = localVideoRef.current.srcObject.getVideoTracks()[0];
      videoTrack.enabled = !videoTrack.enabled;
      setIsVideoOff(!isVideoOff);
    }
  };

  const endCall = () => {
    cleanup();
    navigate('/appointments');
  };

  return (
    <div className="video-consultation">
      <div className="row">
        <div className="col-md-8">
          <div className="video-container position-relative">
            <video
              ref={remoteVideoRef}
              autoPlay
              playsInline
              className="w-100 rounded"
            />
            <video
              ref={localVideoRef}
              autoPlay
              playsInline
              muted
              className="position-absolute bottom-0 end-0 w-25 rounded"
            />
          </div>
        </div>
        <div className="col-md-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Controls</h5>
              <div className="d-grid gap-2">
                <button
                  className={`btn btn-${isMuted ? 'danger' : 'primary'}`}
                  onClick={toggleMute}
                >
                  {isMuted ? 'Unmute' : 'Mute'}
                </button>
                <button
                  className={`btn btn-${isVideoOff ? 'danger' : 'primary'}`}
                  onClick={toggleVideo}
                >
                  {isVideoOff ? 'Turn On Video' : 'Turn Off Video'}
                </button>
                <button
                  className="btn btn-danger"
                  onClick={endCall}
                >
                  End Call
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoConsultation; 