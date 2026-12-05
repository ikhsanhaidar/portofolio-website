param([string]$PdfPath = (Join-Path (Split-Path $PSScriptRoot -Parent) 'Mohamad_Ikhsan_Haidar_AI_Portfolio.pdf'))
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType=WindowsRuntime]
$null = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType=WindowsRuntime]
$null = [Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType=WindowsRuntime]
$taskMethod = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.IsGenericMethod -and $_.GetParameters().Count -eq 1 } | Select-Object -First 1
function AwaitResult($operation, $resultType) {
  $task = $taskMethod.MakeGenericMethod($resultType).Invoke($null, @($operation)); $task.Wait(); $task.Result
}
function AwaitAction($operation) {
  $method = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and -not $_.IsGenericMethod -and $_.GetParameters().Count -eq 1 } | Select-Object -First 1
  $task = $method.Invoke($null, @($operation)); $task.Wait()
}
$absolutePdf = (Resolve-Path -LiteralPath $PdfPath).Path
$file = AwaitResult ([Windows.Storage.StorageFile]::GetFileFromPathAsync($absolutePdf)) ([Windows.Storage.StorageFile])
$pdf = AwaitResult ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($file)) ([Windows.Data.Pdf.PdfDocument])
for ($index=0; $index -lt $pdf.PageCount; $index++) {
  $page = $pdf.GetPage($index)
  $stream = [Windows.Storage.Streams.InMemoryRandomAccessStream]::new()
  $options = [Windows.Data.Pdf.PdfPageRenderOptions]::new(); $options.DestinationWidth=1440
  AwaitAction ($page.RenderToStreamAsync($stream,$options))
  $reader = [Windows.Storage.Streams.DataReader]::new($stream.GetInputStreamAt(0))
  $null = AwaitResult ($reader.LoadAsync([uint32]$stream.Size)) ([uint32])
  $bytes = New-Object byte[] $stream.Size; $reader.ReadBytes($bytes)
  [IO.File]::WriteAllBytes((Join-Path $PSScriptRoot ('pdf-page-' + ($index+1) + '.png')), $bytes)
  Write-Output ('Rendered PDF page ' + ($index+1) + ': ' + $page.Size.Width + ' x ' + $page.Size.Height)
  $reader.Dispose();$stream.Dispose();$page.Dispose()
}
