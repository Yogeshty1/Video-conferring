import { useEffect, useRef, useState } from "react";

function CameraTest() {
  const videoRef = useRef(null);
  const [logs, setLogs] = useState([]);
  const [devices, setDevices] = useState([]);

  const addLog = (message) => {
    setLogs(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  useEffect(() => {
    addLog("Starting camera test...");
    
    // Check available devices
    navigator.mediaDevices.enumerateDevices()
      .then(deviceList => {
        const videoDevices = deviceList.filter(device => device.kind === 'videoinput');
        setDevices(videoDevices);
        addLog(`Found ${videoDevices.length} video devices`);
        videoDevices.forEach((device, index) => {
          addLog(`Device ${index}: ${device.label || 'Unknown'}`);
        });
      })
      .catch(err => addLog(`Error enumerating devices: ${err.message}`));

    // Try different camera configurations
    testCameraConfigurations();
  }, []);

  const testCameraConfigurations = async () => {
    const configs = [
      { video: true, audio: false, name: "Video only" },
      { video: { width: 640, height: 480 }, audio: false, name: "Video 640x480" },
      { video: { width: 320, height: 240 }, audio: false, name: "Video 320x240" },
      { video: { facingMode: 'user' }, audio: false, name: "Front camera" },
      { video: true, audio: true, name: "Video + Audio" }
    ];

    for (const config of configs) {
      addLog(`Testing: ${config.name}`);
      try {
        const stream = await navigator.mediaDevices.getUserMedia(config);
        addLog(`✓ SUCCESS: ${config.name}`);
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        
        // Stop after 3 seconds
        setTimeout(() => {
          stream.getTracks().forEach(track => track.stop());
          addLog(`Stopped: ${config.name}`);
        }, 3000);
        
        break; // Stop testing after first success
      } catch (error) {
        addLog(`✗ FAILED: ${config.name} - ${error.name}: ${error.message}`);
      }
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'monospace' }}>
      <h2>Camera Diagnostic Tool</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <h3>Available Video Devices:</h3>
        {devices.map((device, index) => (
          <div key={device.deviceId}>
            Device {index}: {device.label || 'Unknown'} (ID: {device.deviceId})
          </div>
        ))}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Test Video:</h3>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{ width: '320px', border: '1px solid #ccc' }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Diagnostic Logs:</h3>
        <div style={{ 
          backgroundColor: '#f5f5f5', 
          padding: '10px', 
          height: '200px', 
          overflow: 'auto',
          fontSize: '12px'
        }}>
          {logs.map((log, index) => (
            <div key={index}>{log}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CameraTest;
