# Generates the 1200x630 social share image.
# Run from the client directory: pwsh -File scripts/generate-brand-assets.ps1
# The generated file is committed, so this is a one-off/refresh utility and is
# not part of the production build. The favicon, touch icon and PWA icons come
# from the official favicon package and are not regenerated here.

Add-Type -AssemblyName System.Drawing

$projectRoot = Split-Path -Parent $PSScriptRoot
$publicDir = Join-Path $projectRoot 'public'

function Get-Color([string]$hex) {
  return [System.Drawing.ColorTranslator]::FromHtml($hex)
}

function Draw-BridgeMark {
  param(
    $graphics,
    [double]$x,
    [double]$y,
    [double]$size,
    [double]$margin = 0.08
  )

  $scale = ($size * (1 - 2 * $margin)) / 200.0

  function ToPoint([double]$px, [double]$py) {
    return [System.Drawing.PointF]::new(
      [float]($x + $margin * $size + $px * $scale),
      [float]($y + $margin * $size + $py * $scale)
    )
  }

  $brush1 = [System.Drawing.Drawing2D.LinearGradientBrush]::new(
    (ToPoint 101.55 16.30), (ToPoint 118.6 159.9), (Get-Color '#35bdd3'), (Get-Color '#12708a')
  )
  $graphics.FillPolygon($brush1, [System.Drawing.PointF[]]@(
      (ToPoint 101.55 16.30), (ToPoint 190.87 171.01), (ToPoint 119.30 157.52), (ToPoint 125.65 85.01)
    ))

  $brush2 = [System.Drawing.Drawing2D.LinearGradientBrush]::new(
    (ToPoint 193.5 174.0), (ToPoint 56.2 116.2), (Get-Color '#7ee0e6'), (Get-Color '#1ca0ba')
  )
  $graphics.FillPolygon($brush2, [System.Drawing.PointF[]]@(
      (ToPoint 189.04 173.19), (ToPoint 10.39 173.19), (ToPoint 57.86 117.96), (ToPoint 117.47 159.70)
    ))

  $brush3 = [System.Drawing.Drawing2D.LinearGradientBrush]::new(
    (ToPoint 6.5 174.0), (ToPoint 125.2 84.0), (Get-Color '#7ee0e6'), (Get-Color '#1ca0ba')
  )
  $graphics.FillPolygon($brush3, [System.Drawing.PointF[]]@(
      (ToPoint 9.42 170.51), (ToPoint 98.74 15.80), (ToPoint 122.84 84.52), (ToPoint 56.88 115.28)
    ))

  $brush4 = [System.Drawing.Drawing2D.LinearGradientBrush]::new(
    (ToPoint 85.0 105.0), (ToPoint 115.0 135.0), (Get-Color '#35bdd3'), (Get-Color '#1ca0ba')
  )
  $graphics.FillPolygon($brush4, [System.Drawing.PointF[]]@(
      (ToPoint 113.77 100.34), (ToPoint 110.14 141.75), (ToPoint 76.09 117.91)
    ))

  $brush1.Dispose()
  $brush2.Dispose()
  $brush3.Dispose()
  $brush4.Dispose()
}

function New-ShareImage {
  param([string]$path)

  $width = 1200
  $height = 630
  $bitmap = [System.Drawing.Bitmap]::new($width, $height)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

  $bounds = [System.Drawing.Rectangle]::new(0, 0, $width, $height)
  $background = [System.Drawing.Drawing2D.LinearGradientBrush]::new(
    $bounds, (Get-Color '#0b2a4a'), (Get-Color '#0e3557'), 32.0
  )
  $graphics.FillRectangle($background, $bounds)

  $glow = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(26, 53, 189, 211))
  $graphics.FillEllipse($glow, 790, -190, 560, 560)
  $graphics.FillEllipse($glow, -220, 470, 520, 320)

  $white = [System.Drawing.SolidBrush]::new((Get-Color '#ffffff'))
  $cyan = [System.Drawing.SolidBrush]::new((Get-Color '#35bdd3'))
  $aqua = [System.Drawing.SolidBrush]::new((Get-Color '#7ee0e6'))
  $muted = [System.Drawing.SolidBrush]::new((Get-Color '#a9c8d7'))
  $rule = [System.Drawing.Pen]::new((Get-Color '#244b64'), 2)

  $format = [System.Drawing.StringFormat]::GenericTypographic
  $format.FormatFlags = $format.FormatFlags -bor [System.Drawing.StringFormatFlags]::NoWrap

  $wordFont = [System.Drawing.Font]::new(
    'Segoe UI', 28, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel
  )
  $wordSubFont = [System.Drawing.Font]::new(
    'Segoe UI', 13, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel
  )
  $headlineFont = [System.Drawing.Font]::new(
    'Segoe UI', 62, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel
  )
  $subFont = [System.Drawing.Font]::new(
    'Segoe UI', 25, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel
  )
  $bottomFont = [System.Drawing.Font]::new(
    'Segoe UI', 19, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel
  )

  Draw-BridgeMark -graphics $graphics -x 80 -y 52 -size 56 -margin 0.05
  $graphics.DrawString('CRESTBRIDGE', $wordFont, $white, [float]150, [float]51, $format)
  $graphics.DrawString('TECHNOLOGIES', $wordSubFont, $cyan, [float]151, [float]88, $format)

  $graphics.FillRectangle($cyan, 70, 190, 6, 205)
  $graphics.DrawString('Software your school or', $headlineFont, $white, [float]100, [float]172, $format)
  $graphics.DrawString('business can ', $headlineFont, $white, [float]100, [float]254, $format)
  $firstLineWidth = $graphics.MeasureString('business can ', $headlineFont, 10000, $format)
  $graphics.DrawString('run on.', $headlineFont, $cyan, [float](100 + $firstLineWidth.Width), [float]254, $format)

  $graphics.DrawString(
    'Websites · Web applications · Custom software', $subFont, $aqua, [float]100, [float]372, $format
  )

  $graphics.DrawLine($rule, 80, 500, 1120, 500)
  $graphics.DrawString('Owerri, Nigeria', $bottomFont, $muted, [float]80, [float]528, $format)

  $siteLabel = 'crestbridgetechnologies.netlify.app'
  $siteLabelSize = $graphics.MeasureString($siteLabel, $bottomFont, 10000, $format)
  $graphics.DrawString(
    $siteLabel, $bottomFont, $muted, [float](1120 - $siteLabelSize.Width), [float]528, $format
  )

  $bitmap.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)

  $background.Dispose()
  $glow.Dispose()
  $white.Dispose()
  $cyan.Dispose()
  $aqua.Dispose()
  $muted.Dispose()
  $rule.Dispose()
  $wordFont.Dispose()
  $wordSubFont.Dispose()
  $headlineFont.Dispose()
  $subFont.Dispose()
  $bottomFont.Dispose()
  $graphics.Dispose()
  $bitmap.Dispose()
  Write-Host "Wrote $path"
}

New-ShareImage -path (Join-Path $publicDir 'og-image.png')
