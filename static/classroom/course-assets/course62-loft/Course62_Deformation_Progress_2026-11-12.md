# Course62 Deformation Progress / 第62课变形曲线进度

Checked: 2026-11-12. This is an evidence and workflow update, not assignment acceptance.

## English

The source-video review records six visible Scale X readouts: `(0, 31.481)`, `(12.176, 85.185)`, `(35.497, 100)`, `(61.088, 100)`, `(81.726, 79.63)`, and `(100, 42.593)`. The two interior points near the ends are visibly changed to Bezier Smooth. The other point types are inferred from default insertion and the absence of an observed type change. Absolute handle coordinates remain unknown. Values and evidence times are in `Scale_Deformation_Video_Evidence.json`; the video review used sampled stills rather than continuous playback.

The editable scene remains at stage 18. Stage 19 is a diagnostic copy, SHA-256 `535c38ccc1bffec1aebbb26b9cb2fb24064ed8853e6c9e46393d0b9fc6b7f4b53`. Reopening it and reading the native Loft dialogs confirmed only the default endpoints for Scale X and Twist. Scale Y, point types, and handles were not read back. The video-observed points have not been applied to the MAX scene.

The Listener execution check did not pass: the read-only `1+1` test returned a syntax error from a truncated input fragment instead of the expected result. No save command was run, and the stage 19 file hash remains unchanged. The original checkpoint and rubric were not edited. Do not use the failed Listener session to issue scene-edit or save commands until a reliable execution path is verified.

Restarting 3ds Max from the executable then stopped at `Error Loading Plug-in DLL`: `C:\ProgramData\Autodesk\ApplicationPlugins\maxtoa_2024\MAXtoA.dlr` reported Windows error 126 (a specified module could not be found). The MAXtoA package and `MAXtoA.dlr` are present, so the missing dependency has not yet been identified. The resulting error-report dialog was not submitted. The 19 file on disk still matches its recorded SHA-256.

Next: establish a confirmed native execution path on a fresh stage copy; apply only source-visible points; label inferred point types and supplemental handles; save to a new version; reopen and read back all three curves before updating the course status. Overall assignment acceptance remains 0/7.

## 中文

原片Scale X曲线可读到六个点：`(0, 31.481)`、`(12.176, 85.185)`、`(35.497, 100)`、`(61.088, 100)`、`(81.726, 79.63)`、`(100, 42.593)`。靠近两端的两个内部点可见改为Bezier Smooth；其余点类型依据默认插入且未观察到后续改型，标为推断。手柄绝对坐标未知。详细读数及证据时点见 `Scale_Deformation_Video_Evidence.json`；本次依据抽帧静态图，未做连续播放验收。

可编辑主线仍停在第18阶段。第19阶段是诊断副本，SHA-256为`535c38ccc1bffec1aebbb26b9cb2fb24064ed8853e6c9e46393d0b9fc6b7f4b53`。重开后通过原生Loft曲线窗口确认Scale X和Twist都只有默认端点；Scale Y、点类型和手柄尚未读回。视频中的点位还没有写入MAX场景。

Listener执行校验未通过：只读`1+1`测试因输入被截断而返回语法错误，没有得到预期结果。没有运行保存命令，第19阶段文件哈希保持不变；未修改原始检查点和评分表。在验证可靠执行路径前，不要使用当前Listener会话执行场景编辑或保存命令。

随后直接从3ds Max可执行文件重开时，插件初始化停在`Error Loading Plug-in DLL`：`C:\ProgramData\Autodesk\ApplicationPlugins\maxtoa_2024\MAXtoA.dlr`报告Windows错误126（找不到指定模块）。MAXtoA目录及`MAXtoA.dlr`本身存在，具体缺失依赖尚未定位。未提交弹出的错误报告；磁盘上的19号文件哈希仍与记录一致。

下一步：在新的阶段副本上确认原生执行通道；只应用视频可见点位；将推断的点类型与补设手柄明确标记；另存新版本；重开并读回三条曲线后再更新课程状态。整体作业完整验收仍为0/7。
