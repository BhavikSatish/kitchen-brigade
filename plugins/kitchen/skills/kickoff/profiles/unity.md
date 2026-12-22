<!-- Kickoff: copy everything below this comment into docs/PROJECT_PROFILE.md and fill the <placeholders>. Copy run-tests.ps1 (next to this file) to tools/run-tests.ps1.
Proven on Unity 6 (6000.x) on Windows, driven through an MCP server for Unity. Lines for other systems are marked *to verify*. -->
### Stack
Unity <VERSION> (<render pipeline>), C#. Claude drives the editor through a Unity MCP server (`<MCP_NAME>`; proven: MCP for Unity by CoplayDev, package `com.coplaydev.unity-mcp`, HTTP transport). `Packages/packages-lock.json` pins the MCP package's exact commit: update it on purpose, then re-run the M00 smoke test (console read, create/delete a GameObject, run EditMode tests).
**Shell:** every command and test runs with the PowerShell tool, never Bash (Git Bash rewrites arguments that start with `/`, and some Windows setups block it).

### Opening and closing Unity
Claude may open and close the editor itself when a task needs it (or the user asks).
- **Check** (PowerShell): `Get-Process Unity -ErrorAction SilentlyContinue | Select-Object Id, MainWindowTitle`. It is loaded when the title contains `<PROJECT_FOLDER>`.
- **Open** (PowerShell): `Start-Process "<EDITOR_PATH>" -ArgumentList '-projectPath "<PROJECT_PATH>"'` (usually `C:\Program Files\Unity\Hub\Editor\<VERSION>\Editor\Unity.exe`). macOS: `open -na "/Applications/Unity/Hub/Editor/<VERSION>/Unity.app" --args -projectPath "<PROJECT_PATH>"` *to verify*.
  Wait until the window title contains `<PROJECT_FOLDER>` (~1 min), then until the MCP server answers, before calling MCP tools. If its tools are missing, a ToolSearch for the MCP's name reconnects.
- **Close:** save first through the MCP (e.g. its code-execution tool: `EditorSceneManager.SaveOpenScenes(); AssetDatabase.SaveAssets();`), then close the window like the X button:
  `$p = Get-Process Unity | Where-Object MainWindowTitle -like '*<PROJECT_FOLDER>*'; [void]$p.CloseMainWindow(); $p.WaitForExit(120000)`
  If it does not exit, a save dialog is probably open: tell the user. **Never force-kill Unity** (`Stop-Process -Force`, `taskkill /F`, `kill -9`): it can corrupt `Library/`. Don't call `EditorApplication.Exit` through the MCP, and don't turn off an MCP safety check to make it work.
- At the end of a task, leave the editor as the user had it (open or closed) unless they say otherwise.

### Build and test
- **Editor open:** through the MCP: compile, read the console, run the EditMode tests (PlayMode where needed).
- **Editor closed:** headless, directly in the PowerShell tool (never through `powershell -File` or `cmd`): `& .\tools\run-tests.ps1 [-Platform EditMode|PlayMode|All]`, from the project root (the tool's session runs with execution policy Bypass; seen on Windows 11, PowerShell 5.1). From your own terminal: `powershell -ExecutionPolicy Bypass -File tools\run-tests.ps1`. It runs Unity in batchmode, prints a pass/fail summary with each failing test, and exits 0 only if every test passed. Results and logs go to `Logs/tests/`.
- **Verified** = compiles, console clean, all tests pass.

### Where things go (`Assets/<PROJECT>/`)
| Folder | Contents |
|---|---|
| `Core/` | Logic in plain C#, no MonoBehaviours; own assembly, `noEngineReferences: true` if it can live without UnityEngine |
| `Runtime/` | Unity layer: MonoBehaviours, input, views, ScriptableObject classes |
| `Data/` | ScriptableObject assets: tunable numbers live here, not in code |
| `Scenes/` | Game and test scenes |
| `Art/`, `Audio/` | Models, materials, textures / sounds |
| `Tests/EditMode/`, `Tests/PlayMode/` | Automated tests, each in its own assembly |

Assemblies: Runtime → Core; Tests → Core + Runtime; Core never references Runtime. Create assets through Unity (the MCP) so `.meta` files are made. Empty folders get a `.gitkeep`. `docs/` stays at the project root, outside `Assets/`, so Unity doesn't import it.

### Stations
- **The Unity editor** (through the MCP): the Chef only, because the other agents have no MCP tools.
- **Headless tests** (`tools/run-tests.ps1`): one agent at a time, and only while the editor is closed. The Chef can hand this to a Cook, who finishes the tests before handing it back.

### Version control (git: add the lines from profiles/git.md)
- Editor settings: Asset Serialization = Force Text; Version Control = Visible Meta Files. Commit every `.meta` file.
- `.gitignore`: `/[Ll]ibrary/ /[Tt]emp/ /[Oo]bj/ /[Bb]uild/ /[Bb]uilds/ /[Ll]ogs/ /[Uu]ser[Ss]ettings/ /[Mm]emoryCaptures/ /[Rr]ecordings/`; IDE files `.vs/ .idea/ .vscode/ *.csproj *.unityproj *.sln *.suo *.user *.userprefs *.pidb *.booproj *.svd *.pdb *.mdb *.opendb *.VC.db`; build output `*.apk *.aab sysinfo.txt crashlytics-buildid.txt`.
- `.gitattributes`: first `* text=auto eol=lf` (Unity writes LF; this stops false "modified" files on Windows). Then Git LFS (`git lfs install --local`, leaves global git config alone), one line each `<pattern> filter=lfs diff=lfs merge=lfs -text` for `*.png *.jpg *.jpeg *.tga *.tif *.tiff *.psd *.exr *.hdr *.fbx *.obj *.blend *.dae *.3ds *.max *.ma *.mb *.wav *.ogg *.mp3 *.aif *.aiff *.flac *.mp4 *.mov *.ttf *.otf *.dll *.so`; add `*.raw *.r16` for terrain heightmaps.
- Team projects: lock scenes (`*.unity`), prefabs (`*.prefab`) and binary assets before editing (`git lfs lock`) *to verify*.
- Optional later: UnityYAMLMerge as the merge driver for scenes and prefabs (only useful once branches get merged).

### Proven patterns (use when they fit)
- **Simulation-heavy games:** advance the simulation in `FixedUpdate` (e.g. Fixed Timestep 0.01 s = 100 Hz; Maximum Allowed Timestep 0.1 s, so a freeze costs at most 10 catch-up steps). The core exposes `Advance(double dt)`, which tests call directly. Views blend the last two states in `Update` (interpolation). If some physics needs a higher rate, sub-step inside `Advance`.
- Values that must stay exact over large ranges use `double` in the core; Unity's `float` stays in the view layer.

### Known traps
- The MCP server may download its Python dependencies when it starts and time out if the network stalls ("Local HTTP server did not become reachable"): start the server again from the MCP's Unity window, then connect.
- Unity can stall in the background after launch until its window is brought to the front.
- If you choose a SHA-256 git repository (`git init --object-format=sha256`), some git GUIs and `gh repo create` can't handle it yet; use the git command line when a tool fails.
