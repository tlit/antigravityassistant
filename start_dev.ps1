$frontend = Start-Process npm -ArgumentList "run dev" -WorkingDirectory "frontend" -PassThru
$backend = Start-Process venv\Scripts\python -ArgumentList "main.py" -WorkingDirectory "backend" -PassThru

Write-Host "Started Frontend (PID: $($frontend.Id)) and Backend (PID: $($backend.Id))"
Write-Host "Press any key to stop..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

Stop-Process -Id $frontend.Id -ErrorAction SilentlyContinue
Stop-Process -Id $backend.Id -ErrorAction SilentlyContinue
Write-Host "Systems Terminated."
