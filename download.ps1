[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$url = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/89209e34-8d16-43d2-8f78-e2fe5d71f3f6/ChatGPT-Image-Feb-8-2026-10_09_01-PM-1770570155745.png?width=2000&height=2000&resize=contain"
$out = "C:\Users\divya\orchids-projects\aquamarine-wren\public\devneer-bottles.png"
$wc = New-Object System.Net.WebClient
$wc.DownloadFile($url, $out)
Write-Host "Downloaded to $out"
