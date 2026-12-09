@echo off
title A1 Communication Learning Portal
powershell -ExecutionPolicy Bypass -Command "$client = New-Object System.Net.Sockets.TcpClient; try { $client.Connect('127.0.0.1', 8080); $running = $true; $client.Close() } catch { $running = $false }; if (-not $running) { Start-Process powershell -ArgumentList '-ExecutionPolicy Bypass -WindowStyle Minimized -File \"%~dp0server.ps1\"' -WindowStyle Minimized } else { Start-Process 'http://localhost:8080/' }"
