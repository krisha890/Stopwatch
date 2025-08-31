# Stopwatch
A sleek, responsive, and fully functional Stopwatch Web App built with HTML, CSS, and Vanilla JavaScript. This project allows users to measure time with precision, featuring start, pause, reset, and lap functionalities.
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Professional Stopwatch | Precision Timing</title>
    <link rel="stylesheet" href="styles.css">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>
    <div class="container">
        <div class="stopwatch-card">
            <div class="stopwatch-header">
                 <h1><i class="fas fa-stopwatch"></i>  Stopwatch</h1>
                <!-- <p>Precision timing with enterprise-grade accuracy</p> --> 
            </div>
            
            <div class="stopwatch-display">
                <div class="time-display">
                    <div class="time-unit">
                        <span class="time-value" id="hours">00</span>
                        <span class="time-label">Hours</span>
                    </div>
                    <div class="time-separator">:</div>
                    <div class="time-unit">
                        <span class="time-value" id="minutes">00</span>
                        <span class="time-label">Minutes</span>
                    </div>
                    <div class="time-separator">:</div>
                    <div class="time-unit">
                        <span class="time-value" id="seconds">00</span>
                        <span class="time-label">Seconds</span>
                    </div>
                    <div class="time-separator">.</div>
                    <div class="time-unit">
                        <span class="time-value" id="milliseconds">00</span>
                        <span class="time-label">ms</span>
                    </div>
                </div>
            </div>
            
            <div class="stopwatch-controls">
                <button class="btn btn-start" id="startBtn">
                    <i class="fas fa-play"></i> Start
                </button>
                <button class="btn btn-stop" id="stopBtn" disabled>
                    <i class="fas fa-pause"></i> Stop
                </button>
                <button class="btn btn-reset" id="resetBtn">
                    <i class="fas fa-redo"></i> Reset
                </button>
                <button class="btn btn-lap" id="lapBtn" disabled>
                    <i class="fas fa-flag"></i> Lap
                </button>
            </div>
            
            <div class="lap-section">
                <h3><i class="fas fa-list"></i> Lap Times</h3>
                <div class="lap-list" id="lapList">
                    <div class="lap-placeholder">
                        <p>No lap times recorded yet</p>
                        <p>Start the stopwatch and click Lap to record times</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <script src="script.js"></script>
</body>
</html>
