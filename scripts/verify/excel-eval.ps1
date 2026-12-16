# Recalculate a workbook with Excel (COM) and dump a range to a TSV.
#   -Xlsx file -OutTsv file -Range Q2:Z90000
# or drive a workbook's own input cells case by case:
#   -Xlsx file -OutTsv file -InputsCsv cases.csv -InputCells B4,B5,B6,B7,B8 -OutRange B11:K16
# The csv columns are item,ship,cost,label,paid in the order of -InputCells.
param(
  [Parameter(Mandatory=$true)][string]$Xlsx,
  [Parameter(Mandatory=$true)][string]$OutTsv,
  [string]$Range,
  [string]$InputsCsv,
  [string]$InputCells,
  [string]$OutRange
)
$ErrorActionPreference = 'Stop'
$excel = New-Object -ComObject Excel.Application
trap {
  Write-Output ('TRAP ' + $_.InvocationInfo.PositionMessage + ' :: ' + $_.Exception.GetType().Name + ' :: ' + $_.Exception.Message)
  try { if ($wb) { $wb.Close($false) }; $excel.Quit() } catch {}
  exit 1
}
$excel.Visible = $false
$excel.DisplayAlerts = $false
$wb = $null
$enc = New-Object System.Text.UTF8Encoding($false)
$writer = New-Object System.IO.StreamWriter($OutTsv, $false, $enc)
function Dump-Range($v) {
  $rows = $v.GetLength(0)
  $cols = $v.GetLength(1)
  $sb = New-Object System.Text.StringBuilder
  for ($r = 1; $r -le $rows; $r++) {
    [void]$sb.Clear()
    for ($k = 1; $k -le $cols; $k++) {
      if ($k -gt 1) { [void]$sb.Append("`t") }
      $x = $v[$r, $k]
      if ($null -ne $x) { [void]$sb.Append([string]$x) }
    }
    $writer.WriteLine($sb.ToString())
  }
}
try {
  $wb = $excel.Workbooks.Open($Xlsx, 0, $true)
  $ws = $wb.Worksheets.Item(1)
  if ($InputsCsv) {
    # One cell at a time: bulk 2-D writes and array-borne strings both fail
    # through COM on this machine, plain per-cell values work.
    $cells = $InputCells.Split(',')
    $names = @('item', 'ship', 'cost', 'label')
    $cases = Import-Csv -Path $InputsCsv
    foreach ($c in $cases) {
      for ($i = 0; $i -lt 4; $i++) {
        $addr = [string]$cells[$i]
        $num = [double]($c.($names[$i]))
        $ws.Range($addr).Value2 = $num
      }
      $last = [string]$cells[4]
      if (([string]$c.paid).Trim() -eq 'Yes') { $ws.Range($last).Value2 = 'Yes' } else { $ws.Range($last).Value2 = 'No' }
      $excel.Calculate()
      Dump-Range $ws.Range($OutRange).Value2
    }
  } else {
    $excel.CalculateFull()
    Dump-Range $ws.Range($Range).Value2
  }
} finally {
  $writer.Close()
  if ($wb) { $wb.Close($false) }
  $excel.Quit()
  [void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel)
}
Write-Output ('done: ' + $OutTsv)
