param(
    [Parameter(Mandatory = $true)][string]$InputPath,
    [Parameter(Mandatory = $true)][string]$OutputPath
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
[void][Windows.Foundation.IAsyncAction, Windows.Foundation, ContentType=WindowsRuntime]
[void][Windows.Storage.StorageFile, Windows.Storage, ContentType=WindowsRuntime]
[void][Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType=WindowsRuntime]
[void][Windows.Data.Pdf.PdfPageRenderOptions, Windows.Data.Pdf, ContentType=WindowsRuntime]
[void][Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType=WindowsRuntime]
[void][Windows.Graphics.Imaging.BitmapDecoder, Windows.Graphics.Imaging, ContentType=WindowsRuntime]
[void][Windows.Graphics.Imaging.SoftwareBitmap, Windows.Graphics.Imaging, ContentType=WindowsRuntime]
[void][Windows.Media.Ocr.OcrEngine, Windows.Foundation, ContentType=WindowsRuntime]
[void][Windows.Media.Ocr.OcrResult, Windows.Foundation, ContentType=WindowsRuntime]
[void][Windows.Globalization.Language, Windows.Globalization, ContentType=WindowsRuntime]

$asyncMethod = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.IsGenericMethodDefinition -and
    $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'
} | Select-Object -First 1
$actionMethod = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and -not $_.IsGenericMethodDefinition -and $_.GetParameters().Count -eq 1
} | Select-Object -First 1

function Wait-Operation($operation, [type]$resultType) {
    $task = $asyncMethod.MakeGenericMethod($resultType).Invoke($null, @($operation))
    $task.GetAwaiter().GetResult()
}

$source = (Resolve-Path -LiteralPath $InputPath).Path
$sourceHash = (Get-FileHash -LiteralPath $source -Algorithm SHA256).Hash.ToLowerInvariant()
$destination = [IO.Path]::GetFullPath($OutputPath)
$temporary = "$destination.tmp"
if ((Test-Path -LiteralPath $destination) -or (Test-Path -LiteralPath $temporary)) {
    throw "Output or temporary file already exists: $destination"
}
$file = Wait-Operation ([Windows.Storage.StorageFile]::GetFileFromPathAsync($source)) ([Windows.Storage.StorageFile])
$pdf = Wait-Operation ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($file)) ([Windows.Data.Pdf.PdfDocument])
$engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage([Windows.Globalization.Language]::new('en-US'))
if (-not $engine) { throw 'Windows English OCR is not available.' }

$writer = $null
$createdTemporary = $false
try {
    $fileStream = [IO.File]::Open($temporary, [IO.FileMode]::CreateNew, [IO.FileAccess]::Write)
    $createdTemporary = $true
    $writer = [IO.StreamWriter]::new($fileStream, [Text.UTF8Encoding]::new($false))
    $writer.WriteLine("--- OCR SHA256: $sourceHash ---")
    for ($i = 0; $i -lt $pdf.PageCount; $i++) {
        $page = $pdf.GetPage([uint32]$i)
        $stream = [Windows.Storage.Streams.InMemoryRandomAccessStream]::new()
        $bitmap = $null
        try {
            $options = [Windows.Data.Pdf.PdfPageRenderOptions]::new()
            $options.DestinationWidth = [uint32]($page.Size.Width * 2)
            $options.DestinationHeight = [uint32]($page.Size.Height * 2)
            $task = $actionMethod.Invoke($null, @($page.RenderToStreamAsync($stream, $options)))
            $null = $task.GetAwaiter().GetResult()
            $decoder = Wait-Operation ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
            $bitmap = Wait-Operation ($decoder.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
            $result = Wait-Operation ($engine.RecognizeAsync($bitmap)) ([Windows.Media.Ocr.OcrResult])
            $writer.WriteLine("--- Page $($i + 1) ---")
            foreach ($line in $result.Lines) { $writer.WriteLine($line.Text) }
            if (($i + 1) % 10 -eq 0) { Write-Output "OCR processed $($i + 1)/$($pdf.PageCount) pages" }
        } finally {
            if ($bitmap) { $bitmap.Dispose() }
            $stream.Dispose()
            $page.Dispose()
        }
    }
    $writer.Dispose()
    $writer = $null
    if ((Get-FileHash -LiteralPath $source -Algorithm SHA256).Hash.ToLowerInvariant() -ne $sourceHash) {
        throw 'The PDF changed while OCR was running; the output was not saved.'
    }
    Move-Item -LiteralPath $temporary -Destination $destination -ErrorAction Stop
    Write-Output "OCR completed for $($pdf.PageCount) pages."
} finally {
    if ($writer) { $writer.Dispose() }
    if ($createdTemporary -and (Test-Path -LiteralPath $temporary)) {
        Remove-Item -LiteralPath $temporary
    }
}
