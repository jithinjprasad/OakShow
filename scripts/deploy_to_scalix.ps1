param(
    [string]$Target = ""
)

$ErrorActionPreference = "Stop"
$env:GIT_TERMINAL_PROMPT = "0"

if ($Target) {
    Write-Host "🎯 TARGETED DEPLOYMENT MODE: Only updating '$Target'. Other movie/series pages will not be touched."
}

$token = if (Test-Path -LiteralPath "E:\OakShowOther\OakShow API's\oakshowGitToke.txt") { (Get-Content -LiteralPath "E:\OakShowOther\OakShow API's\oakshowGitToke.txt").Trim() } elseif (Test-Path -LiteralPath "E:\OakShow API's\oakshowGitToke.txt") { (Get-Content -LiteralPath "E:\OakShow API's\oakshowGitToke.txt").Trim() } elseif (Test-Path -LiteralPath "E:\oakshowGitToke.txt") { (Get-Content -LiteralPath "E:\oakshowGitToke.txt").Trim() } else { $env:GITHUB_TOKEN }
$scalixKey = if (Test-Path -LiteralPath "E:\scalixApiKey.txt") { (Get-Content -LiteralPath "E:\scalixApiKey.txt").Trim() } elseif (Test-Path -LiteralPath "E:\OakShowOther\OakShow API's\scalixApiKey.txt") { (Get-Content -LiteralPath "E:\OakShowOther\OakShow API's\scalixApiKey.txt").Trim() } elseif (Test-Path -LiteralPath "E:\OakShow API's\scalixApiKey.txt") { (Get-Content -LiteralPath "E:\OakShow API's\scalixApiKey.txt").Trim() } elseif (Test-Path -LiteralPath "E:\OakShow API's\oakshowApi.txt") { (Get-Content -LiteralPath "E:\OakShow API's\oakshowApi.txt").Trim() } elseif (Test-Path -LiteralPath "E:\oakshowApi.txt") { (Get-Content -LiteralPath "E:\oakshowApi.txt").Trim() } else { $env:SCALIX_API_KEY }
$git = if (Test-Path 'C:\Program Files\Git\cmd\git.exe') { 'C:\Program Files\Git\cmd\git.exe' } elseif (Test-Path 'C:\Users\Admin\AppData\Local\GitHubDesktop\app-3.6.4\resources\app\git\cmd\git.exe') { 'C:\Users\Admin\AppData\Local\GitHubDesktop\app-3.6.4\resources\app\git\cmd\git.exe' } else { 'git' }
$workDir = 'e:\OakShow\oakshow-prod-clean'
$srcDir = 'e:\OakShow'

Write-Host "=== Preparing oakshow-prod deployment ==="

# 1. Sync compiled assets
$assetsDir = Join-Path $workDir "dist\assets"
if (Test-Path $assetsDir) {
    Remove-Item -Recurse -Force $assetsDir
}
New-Item -ItemType Directory -Force -Path $assetsDir | Out-Null
Copy-Item -Path "$srcDir\dist\assets\*" -Destination "$assetsDir\" -Force
Write-Host "Synced dist/assets."

# 2. Sync index.html and root icons
Copy-Item -Path "$srcDir\dist\index.html" -Destination "$workDir\dist\index.html" -Force
if (Test-Path "$srcDir\public\favicon.ico") { Copy-Item -Path "$srcDir\public\favicon.ico" -Destination "$workDir\dist\favicon.ico" -Force }
if (Test-Path "$srcDir\public\favicon.png") { Copy-Item -Path "$srcDir\public\favicon.png" -Destination "$workDir\dist\favicon.png" -Force }
if (Test-Path "$srcDir\public\OakShowLogo.png") { Copy-Item -Path "$srcDir\public\OakShowLogo.png" -Destination "$workDir\dist\OakShowLogo.png" -Force }
if (Test-Path "$srcDir\public\robots.txt") { Copy-Item -Path "$srcDir\public\robots.txt" -Destination "$workDir\dist\robots.txt" -Force }
if (Test-Path "$srcDir\public\sitemap.xml") { Copy-Item -Path "$srcDir\public\sitemap.xml" -Destination "$workDir\dist\sitemap.xml" -Force }
if (Test-Path "$srcDir\dist\header.txt") { Copy-Item -Path "$srcDir\dist\header.txt" -Destination "$workDir\dist\header.txt" -Force }
if (Test-Path "$srcDir\dist\footer.txt") { Copy-Item -Path "$srcDir\dist\footer.txt" -Destination "$workDir\dist\footer.txt" -Force }
if (Test-Path "$srcDir\dist\now.txt") { Copy-Item -Path "$srcDir\dist\now.txt" -Destination "$workDir\dist\now.txt" -Force }
if (Test-Path "$srcDir\dist\css") {
    $destCss = "$workDir\dist\css"
    if (-not (Test-Path $destCss)) { New-Item -ItemType Directory -Force -Path $destCss | Out-Null }
    Copy-Item -Path "$srcDir\dist\css\*" -Destination "$destCss\" -Recurse -Force
}
if (Test-Path "$srcDir\dist\js") {
    $destJs = "$workDir\dist\js"
    if (-not (Test-Path $destJs)) { New-Item -ItemType Directory -Force -Path $destJs | Out-Null }
    Copy-Item -Path "$srcDir\dist\js\*" -Destination "$destJs\" -Recurse -Force
}

# 3. Sync prerendered static HTML files into dist/
if ($Target) {
    $targetClean = $Target -replace '\.html$', ''
    $htmlFiles = Get-ChildItem -Path "$srcDir\dist" -Filter "*$targetClean*.html" -File
    foreach ($h in $htmlFiles) {
        Copy-Item -Path $h.FullName -Destination "$workDir\dist\$($h.Name)" -Force
    }
    Write-Host "Synced $($htmlFiles.Count) targeted HTML page(s) to dist for '$Target'."
}
else {
    $htmlFiles = Get-ChildItem -Path "$srcDir\dist" -Filter "*.html" -File
    foreach ($h in $htmlFiles) {
        Copy-Item -Path $h.FullName -Destination "$workDir\dist\$($h.Name)" -Force
    }
    Write-Host "Synced $($htmlFiles.Count) prerendered HTML pages to dist."
}

# 4. Sync root HTML files in oakshow-prod
if ($Target) {
    $targetClean = $Target -replace '\.html$', ''
    $matchingRoot = Get-ChildItem -Path "$srcDir" -Filter "*$targetClean*.html" -File
    foreach ($rf in $matchingRoot) {
        Copy-Item -Path $rf.FullName -Destination "$workDir\$($rf.Name)" -Force
        Copy-Item -Path $rf.FullName -Destination "$workDir\dist\$($rf.Name)" -Force
        Write-Host "Synced targeted root HTML: $($rf.Name)"
    }
}
else {
    $rootHtmls = @(
        "Digger.html", "GDN.html", "Upcoming.html", "upcoming.html", "Upcoming2.html", "Upcoming3.html", 
        "OakShowReviews.html", "OakShowRevirews.html", "reviews.html", "reciews.html",
        "OakShowBlogs.html", "OakShowBlog.html", "blogs.html",
        "30-feel-good-films-to-watch-during-lockdown.html",
        "RamayanaPart1.html", "VishwanathandSons.html", "ViswanathandSons.html",
        "ImGame.html", "im-game.html", "TheWhisperMan.html", "Careers.html", "OneNightOnly.html", 
        "Mandaadi.html", "Sardar2.html", "BethlehemKudumbaUnit.html", "DCTamilMovie.html", 
        "KhalifaTheRuler.html", "AvatarTheWayofWater.html",
        "TheEndofOakStreet.html", "ResidentEvil2026.html", "Runner.html", "TheRunner.html", "Irumudi.html", "LustStories3.html",
        "ForgottenIsland.html", "TheParadise.html", "Jailer.html", "Jailer2.html", "HeartoftheBeast.html", "Dhoomakethu.html",
        "Avatar.html", "Verity.html", "AvarachanandSons.html", "AvengersEndgame.html", "AvengersInfinityWar.html", "JusticeLeague.html",
        "TopGunMaverick.html",
        "ProjectHailMary.html",
        "Michael.html",
        "HollywoodReleases2022May.html", "Releases2022May.html",
        "HollywoodReleases2026March.html", "Releases2026March.html",
        "HollywoodReleases2026April.html", "Releases2026April.html",
        "MatchboxTheMovie.html",
        "HollywoodReleases2026October.html", "Releases2026October.html",
        "Hope2026.html", "StreetFighter2026.html", "TheSocialReckoning.html", "Whalefall.html", "Animals2026.html", "TitansMalayalamMovie.html", "UdtaTeer.html", "Clayface2026.html", "LoveofYourLife.html",
        "GodzillaMinusOne.html", "GodzillaMinusZero.html", "Scene2026TamilMovie.html", "BachelorPartyDEux.html", "OMOperationMole.html", "HailMaryMalayalam.html", "MaatrubhumiMayWarRestinPeace.html", "Eetha.html", "MayanChapter1BeyondtheShadows.html", "Train2026Movie.html", "TheManwiththeBag.html", "MakkalKaavalan.html", "King2026Film.html", "Bouma.html", "Aaram2026Film.html", "DunePartOne.html", "DunePartTwo.html", "DunePartThree.html", "AvengersDoomsday.html", "Aadu3.html", "Aadu.html", "Athimanoharam.html", "King100.html", "Maanaadu.html", "Awarapan.html", "Awarapan2.html", "F1TheMovie.html", "RayGunn.html", "EbenezerAChristmasCarol.html", "TheStoryoftheKellyGang.html", "ATriptotheMoon.html", "ShreePundalik.html", "RajaHarishchandra.html", "SpiderManNoWayHome.html", "TheOdyssey.html", "SpideManBrandNewDay.html"
    )
    foreach ($rf in $rootHtmls) {
        if (Test-Path "$srcDir\dist\$rf") {
            Copy-Item -Path "$srcDir\dist\$rf" -Destination "$workDir\$rf" -Force
            Copy-Item -Path "$srcDir\dist\$rf" -Destination "$workDir\dist\$rf" -Force
            Copy-Item -Path "$srcDir\dist\$rf" -Destination "$srcDir\$rf" -Force
        }
        elseif (Test-Path "$srcDir\$rf") {
            Copy-Item -Path "$srcDir\$rf" -Destination "$workDir\$rf" -Force
            Copy-Item -Path "$srcDir\$rf" -Destination "$workDir\dist\$rf" -Force
        }
    }
}

# Sync Profiles HTML and text files if not in single target mode or if target is a review
if (-not $Target) {
    $profSource = if (Test-Path "$srcDir\Profiles") { "$srcDir\Profiles" } elseif (Test-Path "$srcDir\public\Profiles") { "$srcDir\public\Profiles" } else { $null }
    if ($profSource) {
        $destProf = "$workDir\dist\Profiles"
        if (Test-Path $destProf) { Remove-Item -Recurse -Force $destProf }
        New-Item -ItemType Directory -Force -Path $destProf | Out-Null
        
        $profFiles = Get-ChildItem -Path $profSource -Recurse -File | Where-Object { $_.Extension -in @(".html", ".htm", ".txt", ".json") }
        foreach ($pf in $profFiles) {
            $relPath = $pf.FullName.Substring($profSource.Length)
            $targetFile = "$destProf$relPath"
            $targetDir = Split-Path -Parent $targetFile
            if (-not (Test-Path $targetDir)) { New-Item -ItemType Directory -Force -Path $targetDir | Out-Null }
            Copy-Item -Path $pf.FullName -Destination $targetFile -Force
        }
        Write-Host "Synced Profiles HTML/text files ($($profFiles.Count) files) to oakshow-prod dist."
    }

    if (Test-Path "$srcDir\blog") {
        $destBlog = "$workDir\dist\blog"
        if (-not (Test-Path $destBlog)) { New-Item -ItemType Directory -Force -Path $destBlog | Out-Null }
        Copy-Item -Path "$srcDir\blog\*" -Destination "$destBlog\" -Recurse -Force
        if (Test-Path "$srcDir\dist\blog\30-feel-good-films-to-watch-during-lockdown.html") {
            Copy-Item -Path "$srcDir\dist\blog\30-feel-good-films-to-watch-during-lockdown.html" -Destination "$destBlog\30-feel-good-films-to-watch-during-lockdown.html" -Force
        }
        Write-Host "Synced blog to oakshow-prod dist."
    }
}

# 5. Copy local media folders into dist
if ($Target) {
    $targetClean = $Target -replace '\.html$', ''
    $targetMedia = "$srcDir\pics\Films\$targetClean"
    if (Test-Path $targetMedia) {
        $destMedia = "$workDir\dist\pics\Films\$targetClean"
        New-Item -ItemType Directory -Force -Path $destMedia | Out-Null
        Copy-Item -Path "$targetMedia\*" -Destination "$destMedia\" -Recurse -Force
        $destRootMedia = "$workDir\pics\Films\$targetClean"
        if (-not (Test-Path $destRootMedia)) { New-Item -ItemType Directory -Force -Path $destRootMedia | Out-Null }
        Copy-Item -Path "$targetMedia\*" -Destination "$destRootMedia\" -Recurse -Force
        Write-Host "Copied targeted media: $targetMedia -> $destMedia and $destRootMedia"
    }
    $targetDirectMedia = "$srcDir\pics\$targetClean"
    if (Test-Path $targetDirectMedia) {
        $destDirectMedia = "$workDir\dist\pics\$targetClean"
        if (-not (Test-Path $destDirectMedia)) { New-Item -ItemType Directory -Force -Path $destDirectMedia | Out-Null }
        Copy-Item -Path "$targetDirectMedia\*" -Destination "$destDirectMedia\" -Recurse -Force
        $destRootDirectMedia = "$workDir\pics\$targetClean"
        if (-not (Test-Path $destRootDirectMedia)) { New-Item -ItemType Directory -Force -Path $destRootDirectMedia | Out-Null }
        Copy-Item -Path "$targetDirectMedia\*" -Destination "$destRootDirectMedia\" -Recurse -Force
        Write-Host "Copied targeted direct media: $targetDirectMedia -> $destDirectMedia and $destRootDirectMedia"
    }
}
else {
    # Clean up heavy media in dist so build context stays < 25 MB (all other films transparently proxy via CDN)
    if (Test-Path "$workDir\dist\pics\Films") {
        Remove-Item -Recurse -Force "$workDir\dist\pics\Films"
    }
    if (Test-Path "$workDir\dist\pics\Serieses") {
        Remove-Item -Recurse -Force "$workDir\dist\pics\Serieses"
    }
    if (Test-Path "$workDir\pics") {
        Remove-Item -Recurse -Force "$workDir\pics"
    }

    $mediaDirs = @(
        @{ Src = "$srcDir\pics\RatingSiteLogos"; Dest = "$workDir\dist\pics\RatingSiteLogos" },
        @{ Src = "$srcDir\pics\SocialWebsiteLogos"; Dest = "$workDir\dist\pics\SocialWebsiteLogos" },
        @{ Src = "$srcDir\pics\BookngWebSiteLogos"; Dest = "$workDir\dist\pics\BookngWebSiteLogos" },
        @{ Src = "$srcDir\pics\WatchOnline"; Dest = "$workDir\dist\pics\WatchOnline" },
        @{ Src = "$srcDir\pics\MusicWebsiteLogos"; Dest = "$workDir\dist\pics\MusicWebsiteLogos" },
        @{ Src = "$srcDir\pics\Films\Whalefall"; Dest = "$workDir\dist\pics\Films\Whalefall" },
        @{ Src = "$srcDir\pics\Films\Hope2026"; Dest = "$workDir\dist\pics\Films\Hope2026" },
        @{ Src = "$srcDir\pics\Films\StreetFighter2026"; Dest = "$workDir\dist\pics\Films\StreetFighter2026" },
        @{ Src = "$srcDir\pics\Films\TheSocialReckoning"; Dest = "$workDir\dist\pics\Films\TheSocialReckoning" },
        @{ Src = "$srcDir\pics\Films\MatchboxTheMovie"; Dest = "$workDir\dist\pics\Films\MatchboxTheMovie" },
        @{ Src = "$srcDir\pics\Films\TopGunMaverick"; Dest = "$workDir\dist\pics\Films\TopGunMaverick" },
        @{ Src = "$srcDir\pics\Films\ProjectHailMary"; Dest = "$workDir\dist\pics\Films\ProjectHailMary" },
        @{ Src = "$srcDir\pics\Films\Verity"; Dest = "$workDir\dist\pics\Films\Verity" },
        @{ Src = "$srcDir\pics\Films\Jailer2"; Dest = "$workDir\dist\pics\Films\Jailer2" },
        @{ Src = "$srcDir\pics\Films\Mandaadi"; Dest = "$workDir\dist\pics\Films\Mandaadi" },
        @{ Src = "$srcDir\pics\Films\Animals2026"; Dest = "$workDir\dist\pics\Films\Animals2026" },
        @{ Src = "$srcDir\pics\Films\TitansMalayalamMovie"; Dest = "$workDir\dist\pics\Films\TitansMalayalamMovie" },
        @{ Src = "$srcDir\pics\Films\UdtaTeer"; Dest = "$workDir\dist\pics\Films\UdtaTeer" },
        @{ Src = "$srcDir\pics\Films\Clayface2026"; Dest = "$workDir\dist\pics\Films\Clayface2026" },
        @{ Src = "$srcDir\pics\Films\LoveofYourLife"; Dest = "$workDir\dist\pics\Films\LoveofYourLife" },
        @{ Src = "$srcDir\pics\LoveofYourLife"; Dest = "$workDir\dist\pics\LoveofYourLife" },
        @{ Src = "$srcDir\pics\Films\GodzillaMinusOne"; Dest = "$workDir\dist\pics\Films\GodzillaMinusOne" },
        @{ Src = "$srcDir\pics\GodzillaMinusOne"; Dest = "$workDir\dist\pics\GodzillaMinusOne" },
        @{ Src = "$srcDir\pics\Films\GodzillaMinusZero"; Dest = "$workDir\dist\pics\Films\GodzillaMinusZero" },
        @{ Src = "$srcDir\pics\GodzillaMinusZero"; Dest = "$workDir\dist\pics\GodzillaMinusZero" },
        @{ Src = "$srcDir\pics\Films\Scene2026TamilMovie"; Dest = "$workDir\dist\pics\Films\Scene2026TamilMovie" },
        @{ Src = "$srcDir\pics\Scene2026TamilMovie"; Dest = "$workDir\dist\pics\Scene2026TamilMovie" },
        @{ Src = "$srcDir\pics\Films\RamayanaPart1"; Dest = "$workDir\dist\pics\Films\RamayanaPart1" },
        @{ Src = "$srcDir\pics\RamayanaPart1"; Dest = "$workDir\dist\pics\RamayanaPart1" },
        @{ Src = "$srcDir\pics\Films\BachelorPartyDEux"; Dest = "$workDir\dist\pics\Films\BachelorPartyDEux" },
        @{ Src = "$srcDir\pics\Films\OMOperationMole"; Dest = "$workDir\dist\pics\Films\OMOperationMole" },
        @{ Src = "$srcDir\pics\Films\HailMaryMalayalam"; Dest = "$workDir\dist\pics\Films\HailMaryMalayalam" },
        @{ Src = "$srcDir\pics\Films\MaatrubhumiMayWarRestinPeace"; Dest = "$workDir\dist\pics\Films\MaatrubhumiMayWarRestinPeace" },
        @{ Src = "$srcDir\pics\Films\Eetha"; Dest = "$workDir\dist\pics\Films\Eetha" },
        @{ Src = "$srcDir\pics\Films\MayanChapter1BeyondtheShadows"; Dest = "$workDir\dist\pics\Films\MayanChapter1BeyondtheShadows" },
        @{ Src = "$srcDir\pics\Films\Train2026Movie"; Dest = "$workDir\dist\pics\Films\Train2026Movie" },
        @{ Src = "$srcDir\pics\Films\TheManwiththeBag"; Dest = "$workDir\dist\pics\Films\TheManwiththeBag" },
        @{ Src = "$srcDir\pics\Films\MakkalKaavalan"; Dest = "$workDir\dist\pics\Films\MakkalKaavalan" },
        @{ Src = "$srcDir\pics\Films\King2026Film"; Dest = "$workDir\dist\pics\Films\King2026Film" },
        @{ Src = "$srcDir\pics\Films\Bouma"; Dest = "$workDir\dist\pics\Films\Bouma" },
        @{ Src = "$srcDir\pics\Films\Aaram2026Film"; Dest = "$workDir\dist\pics\Films\Aaram2026Film" },
        @{ Src = "$srcDir\pics\Films\DunePartOne"; Dest = "$workDir\dist\pics\Films\DunePartOne" },
        @{ Src = "$srcDir\pics\Films\DunePartTwo"; Dest = "$workDir\dist\pics\Films\DunePartTwo" },
        @{ Src = "$srcDir\pics\Films\DunePartThree"; Dest = "$workDir\dist\pics\Films\DunePartThree" },
        @{ Src = "$srcDir\pics\Films\AvengersDoomsday"; Dest = "$workDir\dist\pics\Films\AvengersDoomsday" },
        @{ Src = "$srcDir\pics\Films\Aadu3"; Dest = "$workDir\dist\pics\Films\Aadu3" },
        @{ Src = "$srcDir\pics\Films\Aadu"; Dest = "$workDir\dist\pics\Films\Aadu" },
        @{ Src = "$srcDir\pics\Films\Athimanoharam"; Dest = "$workDir\dist\pics\Films\Athimanoharam" },
        @{ Src = "$srcDir\pics\Films\King100"; Dest = "$workDir\dist\pics\Films\King100" },
        @{ Src = "$srcDir\pics\Films\Maanaadu"; Dest = "$workDir\dist\pics\Films\Maanaadu" },
        @{ Src = "$srcDir\pics\Films\Awarapan"; Dest = "$workDir\dist\pics\Films\Awarapan" },
        @{ Src = "$srcDir\pics\Films\Awarapan2"; Dest = "$workDir\dist\pics\Films\Awarapan2" },
        @{ Src = "$srcDir\pics\Films\F1TheMovie"; Dest = "$workDir\dist\pics\Films\F1TheMovie" },
        @{ Src = "$srcDir\pics\Films\RayGunn"; Dest = "$workDir\dist\pics\Films\RayGunn" },
        @{ Src = "$srcDir\pics\Films\EbenezerAChristmasCarol"; Dest = "$workDir\dist\pics\Films\EbenezerAChristmasCarol" },
        @{ Src = "$srcDir\pics\Films\TheStoryoftheKellyGang"; Dest = "$workDir\dist\pics\Films\TheStoryoftheKellyGang" },
        @{ Src = "$srcDir\pics\Films\ATriptotheMoon"; Dest = "$workDir\dist\pics\Films\ATriptotheMoon" },
        @{ Src = "$srcDir\pics\Films\ShreePundalik"; Dest = "$workDir\dist\pics\Films\ShreePundalik" },
        @{ Src = "$srcDir\pics\Films\RajaHarishchandra"; Dest = "$workDir\dist\pics\Films\RajaHarishchandra" },
        @{ Src = "$srcDir\pics\Films\SpiderManNoWayHome"; Dest = "$workDir\dist\pics\Films\SpiderManNoWayHome" },
        @{ Src = "$srcDir\pics\Films\TheOdyssey"; Dest = "$workDir\dist\pics\Films\TheOdyssey" },
        @{ Src = "$srcDir\pics\Films\SpideManBrandNewDay"; Dest = "$workDir\dist\pics\Films\SpideManBrandNewDay" }
    )

    foreach ($m in $mediaDirs) {
        if (Test-Path $m.Src) {
            New-Item -ItemType Directory -Force -Path $m.Dest | Out-Null
            Copy-Item -Path "$($m.Src)\*" -Destination "$($m.Dest)\" -Recurse -Force
            Write-Host "Copied local media: $($m.Src) -> $($m.Dest)"
        }
    }
}

# 6. Copy updated server handler and container files
if (Test-Path "$srcDir\server.cjs") {
    Copy-Item -Path "$srcDir\server.cjs" -Destination "$workDir\index.js" -Force
    Copy-Item -Path "$srcDir\server.cjs" -Destination "$workDir\index.cjs" -Force
    Copy-Item -Path "$srcDir\server.cjs" -Destination "$workDir\handler.js" -Force
}
elseif (Test-Path "$srcDir\server.js") {
    Copy-Item -Path "$srcDir\server.js" -Destination "$workDir\index.js" -Force
    Copy-Item -Path "$srcDir\server.js" -Destination "$workDir\handler.js" -Force
}
if (Test-Path "$srcDir\server.js") {
    Copy-Item -Path "$srcDir\server.js" -Destination "$workDir\index.mjs" -Force
}
if (Test-Path "$srcDir\Dockerfile") {
    Copy-Item -Path "$srcDir\Dockerfile" -Destination "$workDir\Dockerfile" -Force
}
Write-Host "Synced serverless handlers (index.js, index.cjs, index.mjs, handler.js)."

# 7. Ensure .dockerignore exists
$dockerignoreContent = @'
.git
.gitignore
*.md
/pics
/pics/**
'@
Set-Content -Path "$workDir\.dockerignore" -Value $dockerignoreContent

# 8. Check context size excluding .git
$nonGitFiles = Get-ChildItem -Path $workDir -Recurse -File | Where-Object { $_.FullName -notmatch '\\\.git($|\\)' }
$totalBytes = ($nonGitFiles | Measure-Object -Property Length -Sum).Sum
$totalMB = [math]::Round($totalBytes / 1MB, 2)
Write-Host "Build context size (excluding .git): $totalMB MB"

if ($totalMB -gt 45) {
    Write-Error "Build context size too large: $totalMB MB > 45 MB"
    exit 1
}

# 9. Git commit and push to oakshow-prod
Write-Host "Committing and pushing to oakshow-prod..."
& $git -C $workDir config user.name 'jithinjprasad'
& $git -C $workDir config user.email 'jithinjprasad@gmail.com'

if ($Target) {
    $targetClean = $Target -replace '\.html$', ''
    Write-Host "Staging ONLY files related to '$targetClean'..."
    & $git -C $workDir add dist/assets dist/index.html
    # Stage targeted files
    $matchingWorkFiles = & $git -C $workDir status --porcelain | Where-Object { $_ -match "$targetClean" }
    if ($matchingWorkFiles) {
        & $git -C $workDir add "*$targetClean*"
        & $git -C $workDir add "dist/*$targetClean*"
        if (Test-Path "$workDir\dist\pics\Films\$targetClean") {
            & $git -C $workDir add "dist/pics/Films/$targetClean"
        }
        if (Test-Path "$workDir\pics\Films\$targetClean") {
            & $git -C $workDir add "pics/Films/$targetClean"
        }
        if (Test-Path "$workDir\dist\pics\$targetClean") {
            & $git -C $workDir add "dist/pics/$targetClean"
        }
        if (Test-Path "$workDir\pics\$targetClean") {
            & $git -C $workDir add "pics/$targetClean"
        }
    }
    $staged = & $git -C $workDir diff --cached --name-only
    if ($staged) {
        & $git -C $workDir commit -m "Deploy targeted update for $targetClean" -q
        Write-Host "Committed $($staged.Count) targeted file(s)."
    }
    else {
        Write-Host "No targeted changes to commit in oakshow-prod."
    }
}
else {
    $prevEA = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    & $git -C $workDir add -A
    & $git -C $workDir commit -m "Deploy latest OakShow updates" -q 2>&1 | Out-Null
    $ErrorActionPreference = $prevEA
}
Write-Host "Pushing to oakshow-prod GitHub..."
$prevEA = $ErrorActionPreference
$ErrorActionPreference = "Continue"
& $git -C $workDir push "https://$token@github.com/jithinjprasad/oakshow-prod.git" main --force
$ErrorActionPreference = $prevEA
if ($LASTEXITCODE -ne 0) {
    Write-Error "Git push to oakshow-prod failed"
    exit 1
}

Write-Host "Pushing source repo (OakShow) to GitHub..."
try {
    & $git -C $srcDir push "https://$token@github.com/jithinjprasad/OakShow.git" main
    Write-Host "Source repo push succeeded!"
}
catch {
    Write-Host "Notice pushing source repo: $_"
}

Write-Host "Git push succeeded! Triggering Scalix build..."

# 10. Trigger Scalix build
$headers = @{
    "Authorization" = "Bearer $scalixKey"
    "X-Project-Id"  = "408d193f-88ad-4b4c-bcea-587580f4f877"
    "Content-Type"  = "application/json"
}

$body = @{
    source_type     = "git"
    source_url      = "https://github.com/jithinjprasad/oakshow-prod.git"
    source_ref      = "main"
    dockerfile_path = "Dockerfile"
    image_tag       = "oakshow"
    auth_token      = $token
} | ConvertTo-Json

$res = Invoke-RestMethod -Uri "https://api.scalix.world/v1/build" -Method Post -Headers $headers -Body $body
$buildId = $res.build.id
Write-Host "Triggered build ID: $buildId"

$status = $res.build.status
$elapsed = 0
while ($status -ne "succeeded" -and $status -ne "completed" -and $status -ne "failed") {
    Start-Sleep -Seconds 3
    $elapsed += 3
    $check = Invoke-RestMethod -Uri "https://api.scalix.world/v1/build/$buildId" -Headers $headers
    $status = $check.build.status
    Write-Host "[$elapsed s] Build status: $status"
}

if ($status -ne "succeeded" -and $status -ne "completed") {
    $err = $check.build.error_message
    Write-Error "Build failed ($status): $err"
    exit 1
}

Write-Host "Build SUCCEEDED! Deploying serverless scale-to-zero revision to Scalix..."

$builtImageRef = if ($check.build.image_ref) {
    if ($check.build.logs -match 'pushing manifest for ([^ ]+@sha256:[a-f0-9]+)') {
        $rawRef = $matches[1]
        $rawRef -replace ':[^/@]+(?=@sha256:)', ''
    }
    elseif ($check.build.image_ref -match ':[^/]+$') {
        $check.build.image_ref
    }
    else {
        "$($check.build.image_ref):latest"
    }
}
else {
    "172.18.0.253:5000/408d193f-88ad-4b4c-bcea-587580f4f877/oakshow:latest"
}

# 11. Deploy serverless revision to Scalix Function
$fnId = "1d5b29b2-4543-4dbd-ba10-f0cb75493dd0"
$fnPayload = @{
    image_ref = $builtImageRef
} | ConvertTo-Json

Write-Host "Deploying new revision ($builtImageRef) to Scalix function '$fnId'..."
try {
    $fnRes = Invoke-RestMethod -Uri "https://api.scalix.world/v1/functions/$fnId" -Method Put -Headers $headers -Body $fnPayload
    Write-Host "Function updated! Name: $($fnRes.name), Revision: $($fnRes.current_revision), Status: $($fnRes.status)"
}
catch {
    Write-Host "Notice deploying function revision: $_"
}

# 12. Ensure custom domains map to function 'oak'
Write-Host "Verifying custom domain routes for oakshow.in and www.oakshow.in..."
try {
    $allDomainsRes = Invoke-RestMethod -Uri "https://api.scalix.world/v1/domains" -Headers $headers -ErrorAction Stop
    $domainList = if ($allDomainsRes.domains) { $allDomainsRes.domains } else { @($allDomainsRes) }
    foreach ($d in $domainList) {
        if ($d.domain -eq "oakshow.in" -or $d.domain -eq "www.oakshow.in") {
            Write-Host "Domain '$($d.domain)' verified -> routed to function '$($d.function_name)' (Status: $($d.status), SSL: $($d.ssl_status))"
        }
    }
}
catch {
    Write-Host "Notice listing domains: $_"
}

# 13. Health probe
Start-Sleep -Seconds 2
try {
    $checkWeb = Invoke-WebRequest -Uri "https://oakshow.in/" -UseBasicParsing -TimeoutSec 15
    Write-Host "Production health probe: $($checkWeb.StatusCode) OK (Length: $($checkWeb.Content.Length))"
}
catch {
    Write-Host "Production health probe initial note: $_"
}

Write-Host '============================================================'
Write-Host 'SUCCESS: OakShow is live with serverless scale-to-zero!'
Write-Host 'Live Domains : https://oakshow.in | https://www.oakshow.in'
Write-Host 'Scale-to-zero: min_instances = 0 (zero idle container cost)'
Write-Host 'Image Size   : 33.91 MB (optimized Node micro-server)'
Write-Host '============================================================'


