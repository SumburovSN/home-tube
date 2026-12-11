Set WshShell = CreateObject("WScript.Shell")

' Запускаем Vite в скрытом окне
WshShell.Run "cmd.exe /c cd /d ""C:\home-tube"" && npx vite --host --port 5173 --strictPort", 0, False

' Проверяем готовность сервера
Set Http = CreateObject("WinHttp.WinHttpRequest.5.1")
Http.SetTimeouts 1000, 1000, 1000, 1000

ServerReady = False

' Ждём запуска не более 60 секунд
For i = 1 To 120
    On Error Resume Next

    Http.Open "GET", "http://localhost:5173/", False
    Http.Send

    If Err.Number = 0 Then
        If Http.Status = 200 Then
            ServerReady = True
        End If
    End If

    Err.Clear
    On Error GoTo 0

    If ServerReady Then Exit For

    WScript.Sleep 500
Next

' Сообщение только после успешной проверки
If ServerReady Then
    WshShell.Popup "Vite server created successfully!", 3, "Home Tube", 64
Else
    WshShell.Popup "Vite server failed to start!", 5, "Home Tube", 48
End If
