<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="zh_CN">
    <context>
        <name>MuscleAlignmentDialog</name>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>Align with MUSCLE</source>
            <translation>用 MUSCLE 比对</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>Input and output</source>
            <translation>输入与输出</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>Input file</source>
            <translation>输入文件</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>...</source>
            <translation>…</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>Output file</source>
            <translation>输出文件</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>Mode</source>
            <translation>模式</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>Mode details:</source>
            <translation>模式详情：</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>Advanced options</source>
            <translation>高级选项</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>Max iterations</source>
            <translation>最大迭代</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>Max time (minutes)</source>
            <translation>最大时间（分钟）</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>Translating alignment to amino allows one to avoid errors of inserting gaps within codon boundaries.</source>
            <translation>将比对翻译为氨基酸序列可避免在密码子边界内插入空位时产生的错误。</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>Translate to amino when aligning</source>
            <translation>比对时翻译为氨基酸</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>Translation table:</source>
            <translation>翻译表：</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>Region to align</source>
            <translation>比对区域</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>-</source>
            <translation>-</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>Whole alignment</source>
            <translation>整个比对</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>Column range</source>
            <translation>列范围</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialog.ui"/>
            <source>Do not re-arrange sequences (-stable)</source>
            <translation>不重排序列（-stable）</translation>
        </message>
    </context>
    <context>
        <name>QObject</name>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="191"/>
            <location filename="../src/MuscleWorker.cpp" line="196"/>
            <location filename="../src/MuscleWorker.cpp" line="202"/>
            <source>Region should be set as 'start..end', start should be less than end, e.g. '1..100'</source>
            <translation>区域应设为'起始..终止'，起始应小于终止，例如'1..100'</translation>
        </message>
    </context>
    <context>
        <name>U2::LocalWorkflow::MusclePrompter</name>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="116"/>
            <source> from %1</source>
            <translation> 来自 %1</translation>
        </message>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="130"/>
            <source>Aligns each MSA supplied &lt;u&gt;%1&lt;/u&gt; with MUSCLE using "&lt;u&gt;%2&lt;/u&gt;" mode.</source>
            <translation>使用"&lt;u&gt;%2&lt;/u&gt;"模式，将 &lt;u&gt;%1&lt;/u&gt; 中的每个 MSA 进行 MUSCLE 比对。</translation>
        </message>
    </context>
    <context>
        <name>U2::LocalWorkflow::MuscleWorker</name>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="60"/>
            <source>Input MSA</source>
            <translation>输入 MSA</translation>
        </message>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="61"/>
            <source>Multiple sequence alignment</source>
            <translation>多序列比对</translation>
        </message>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="70"/>
            <source>Mode</source>
            <translation>模式</translation>
        </message>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="72"/>
            <source>Stable order</source>
            <translation>稳定排序</translation>
        </message>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="60"/>
            <source>Multiple sequence alignment to be processed.</source>
            <translation>待处理的多序列比对。</translation>
        </message>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="61"/>
            <source>Result of alignment.</source>
            <translation>比对结果。</translation>
        </message>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="75"/>
            <source>Max iterations</source>
            <translation>最大迭代</translation>
        </message>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="75"/>
            <source>Maximum number of iterations.</source>
            <translation>最大迭代次数。</translation>
        </message>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="181"/>
            <source>An empty MSA '%1' has been supplied to MUSCLE.</source>
            <translation>已提供空 MSA '%1' 给 MUSCLE。</translation>
        </message>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="76"/>
            <source>Region to align</source>
            <translation>比对区域</translation>
        </message>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="76"/>
            <source>Whole alignment or column range e.g. &lt;b&gt;1..100&lt;/b&gt;.</source>
            <translation>完整比对或列范围，例如 &lt;b&gt;1..100&lt;/b&gt;。</translation>
        </message>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="83"/>
            <source>Align with MUSCLE</source>
            <translation>使用 MUSCLE 比对</translation>
        </message>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="83"/>
            <source>MUSCLE is public domain multiple alignment software for protein and nucleotide sequences.&lt;p&gt;&lt;dfn&gt;MUSCLE stands for MUltiple Sequence Comparison by Log-Expectation.&lt;/dfn&gt;&lt;/p&gt;</source>
            <translation>MUSCLE 是一款公共领域的蛋白质和核苷酸序列多序列比对软件。&lt;p&gt;&lt;dfn&gt;MUSCLE 全称为 MUltiple Sequence Comparison by Log-Expectation。&lt;/dfn&gt;&lt;/p&gt;</translation>
        </message>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="205"/>
            <source>Region end position should be greater than start position</source>
            <translation>区域终止位置应大于起始位置</translation>
        </message>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="239"/>
            <source>Aligned %1 with MUSCLE</source>
            <translation>已使用 MUSCLE 比对 %1</translation>
        </message>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="70"/>
            <source>Selector of preset configurations, that give you the choice of optimizing accuracy, speed, or some compromise between the two. The default favors accuracy.</source>
            <translation>预设配置选择器，可在准确性、速度或两者之间权衡。默认偏向准确性。</translation>
        </message>
        <message>
            <location filename="../src/MuscleWorker.cpp" line="72"/>
            <source>Do not rearrange aligned sequences (-stable switch of MUSCLE). &lt;p&gt;Otherwise, MUSCLE re-arranges sequences so that similar sequences are adjacent in the output file. This makes the alignment easier to evaluate by eye. </source>
            <translation>不重排已比对序列（MUSCLE 的 -stable 选项）。&lt;p&gt;否则，MUSCLE 会重新排列序列，使相似序列在输出文件中相邻，便于目视评估比对。 </translation>
        </message>
    </context>
    <context>
        <name>U2::LocalWorkflow::ProfileToProfileTask</name>
        <message>
            <location filename="../src/ProfileToProfileWorker.cpp" line="120"/>
            <source>Align profile to profile with MUSCLE</source>
            <translation>使用 MUSCLE 进行概形间比对</translation>
        </message>
    </context>
    <context>
        <name>U2::LocalWorkflow::ProfileToProfileWorker</name>
        <message>
            <location filename="../src/ProfileToProfileWorker.cpp" line="112"/>
            <source>Aligned profile to profile with MUSCLE</source>
            <translation>已使用 MUSCLE 完成概形间比对</translation>
        </message>
        <message>
            <location filename="../src/ProfileToProfileWorker.cpp" line="206"/>
            <source>Master profile</source>
            <translation>主概形</translation>
        </message>
        <message>
            <location filename="../src/ProfileToProfileWorker.cpp" line="207"/>
            <source>The main alignment which will be aligned on.</source>
            <translation>将作为基准的主要比对。</translation>
        </message>
        <message>
            <location filename="../src/ProfileToProfileWorker.cpp" line="209"/>
            <source>Second profile</source>
            <translation>第二概形</translation>
        </message>
        <message>
            <location filename="../src/ProfileToProfileWorker.cpp" line="210"/>
            <source>Alignment which will be aligned to the master alignment.</source>
            <translation>将比对到主比对的概形。</translation>
        </message>
        <message>
            <location filename="../src/ProfileToProfileWorker.cpp" line="223"/>
            <source>Align Profile to Profile With MUSCLE</source>
            <translation>使用 MUSCLE 对齐概形</translation>
        </message>
        <message>
            <location filename="../src/ProfileToProfileWorker.cpp" line="224"/>
            <source>Aligns second profile to master profile with MUSCLE aligner.</source>
            <translation>使用 MUSCLE 将第二概形比对到主概形。</translation>
        </message>
    </context>
    <context>
        <name>U2::MuscleAdapter</name>
        <message>
            <location filename="../src/MuscleAdapter.cpp" line="79"/>
            <source>No sequences in input file</source>
            <translation>输入文件中没有序列</translation>
        </message>
        <message>
            <location filename="../src/MuscleAdapter.cpp" line="51"/>
            <location filename="../src/MuscleAdapter.cpp" line="202"/>
            <location filename="../src/MuscleAdapter.cpp" line="293"/>
            <location filename="../src/MuscleAdapter.cpp" line="484"/>
            <source>Internal MUSCLE error: %1</source>
            <translation>MUSCLE 内部错误：%1</translation>
        </message>
        <message>
            <location filename="../src/MuscleAdapter.cpp" line="57"/>
            <location filename="../src/MuscleAdapter.cpp" line="208"/>
            <location filename="../src/MuscleAdapter.cpp" line="299"/>
            <location filename="../src/MuscleAdapter.cpp" line="490"/>
            <source>Undefined internal MUSCLE error</source>
            <translation>未定义的 MUSCLE 内部错误</translation>
        </message>
        <message>
            <location filename="../src/MuscleAdapter.cpp" line="286"/>
            <source>Invalid input alignment</source>
            <translation>无效的输入比对</translation>
        </message>
        <message>
            <location filename="../src/MuscleAdapter.cpp" line="307"/>
            <location filename="../src/MuscleAdapter.cpp" line="497"/>
            <source>Incompatible alphabets</source>
            <translation>字母表不兼容</translation>
        </message>
        <message>
            <location filename="../src/MuscleAdapter.cpp" line="336"/>
            <source>Aligning profiles</source>
            <translation>正在比对概形</translation>
        </message>
        <message>
            <location filename="../src/MuscleAdapter.cpp" line="339"/>
            <source>Building output</source>
            <translation>正在生成输出</translation>
        </message>
        <message>
            <location filename="../src/MuscleAdapter.cpp" line="522"/>
            <source>Aligning sequence %1 of %2</source>
            <translation>正在比对第 %1/%2 条序列</translation>
        </message>
        <message>
            <location filename="../src/MuscleAdapter.cpp" line="557"/>
            <source>Merging results: %1 of %2</source>
            <translation>合并结果：%1/%2</translation>
        </message>
        <message>
            <location filename="../src/MuscleUtils.cpp" line="88"/>
            <source>Unsupported alphabet: %1</source>
            <translation>不支持的字母表：%1</translation>
        </message>
    </context>
    <context>
        <name>U2::MuscleAddSequencesToProfileTask</name>
        <message>
            <location filename="../src/MuscleTask.cpp" line="311"/>
            <source>MUSCLE align profiles '%1' vs '%2'</source>
            <translation>MUSCLE 对齐概形 '%1' 与 '%2'</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="313"/>
            <source>MUSCLE align '%2' by profile '%1'</source>
            <translation>MUSCLE 使用概形 '%1' 对齐 '%2'</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="322"/>
            <source>A problem occurred during aligning profile to profile with MUSCLE. The original alignment is no more available.</source>
            <translation>使用 MUSCLE 进行概形间比对时出现问题，原始比对已不可用。</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="355"/>
            <source>Sequences in file have different alphabets %1</source>
            <translation>文件中序列的字母表不同：%1</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="375"/>
            <source>No sequences found in file %1</source>
            <translation>文件 %1 中未找到序列</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="377"/>
            <source>No alignment found in file %1</source>
            <translation>文件 %1 中未找到比对</translation>
        </message>
    </context>
    <context>
        <name>U2::MuscleAlignDialogController</name>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="102"/>
            <source>Error</source>
            <translation>错误</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="102"/>
            <source>Illegal alignment region</source>
            <translation>无效的比对区域</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="47"/>
            <source>Align</source>
            <translation>比对</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="48"/>
            <source>Cancel</source>
            <translation>取消</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="248"/>
            <source>MUSCLE default</source>
            <translation>MUSCLE 默认</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="249"/>
            <source>&lt;p&gt;The default settings are designed to give the best accuracy</source>
            <translation>&lt;p&gt;默认设置旨在提供最佳准确性</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="250"/>
            <source>&lt;p&gt;&lt;b&gt;Command line:&lt;/b&gt; muscle &lt;no-parameters&gt;</source>
            <translation>&lt;p&gt;&lt;b&gt;命令行：&lt;/b&gt; muscle &lt;no-parameters&gt;</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="254"/>
            <source>Large alignment</source>
            <translation>大规模比对</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="255"/>
            <source>&lt;p&gt;If you have a large number of sequences (a few thousand), or they are very long, then the default settings may be too slow for practical use. A good compromise between speed and accuracy is to run just the first two iterations of the algorithm</source>
            <translation>&lt;p&gt;如果序列数量很大（数千条）或序列非常长，默认设置可能运行过慢。速度与准确性的良好折中方案是仅运行算法的前两次迭代</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="256"/>
            <source>&lt;p&gt;&lt;b&gt;Command line:&lt;/b&gt; muscle &lt;i&gt;-maxiters 2&lt;/i&gt;</source>
            <translation>&lt;p&gt;&lt;b&gt;命令行：&lt;/b&gt; muscle &lt;i&gt;-maxiters 2&lt;/i&gt;</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="260"/>
            <source>Refine only</source>
            <translation>仅优化</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="261"/>
            <source>&lt;p&gt;Improves existing alignment without complete realignment</source>
            <translation>&lt;p&gt;在不进行完整重新比对的情况下优化现有比对</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="262"/>
            <source>&lt;p&gt;&lt;b&gt;Command line:&lt;/b&gt; muscle &lt;i&gt;-refine&lt;/i&gt;</source>
            <translation>&lt;p&gt;&lt;b&gt;命令行：&lt;/b&gt; muscle &lt;i&gt;-refine&lt;/i&gt;</translation>
        </message>
    </context>
    <context>
        <name>U2::MuscleAlignOwnSequencesToSelfAction</name>
        <message>
            <location filename="../src/MuscleTask.cpp" line="646"/>
            <source>MUSCLE align rows to alignment '%1'</source>
            <translation>MUSCLE 将行比对到比对 '%1'</translation>
        </message>
    </context>
    <context>
        <name>U2::MuscleAlignWithExtFileSpecifyDialogController</name>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="136"/>
            <source>Align</source>
            <translation>比对</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="137"/>
            <source>Cancel</source>
            <translation>取消</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="163"/>
            <source>Open an alignment file</source>
            <translation>打开比对文件</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="176"/>
            <source>Save an multiple alignment file</source>
            <translation>保存多序列比对文件</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="207"/>
            <source>Error</source>
            <translation>错误</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="207"/>
            <source>Illegal alignment region</source>
            <translation>无效的比对区域</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="224"/>
            <source>Input file is not set!</source>
            <translation>未设置输入文件！</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="224"/>
            <location filename="../src/MuscleAlignDialogController.cpp" line="226"/>
            <source>Align with Muscle</source>
            <translation>使用 MUSCLE 比对</translation>
        </message>
        <message>
            <location filename="../src/MuscleAlignDialogController.cpp" line="226"/>
            <source>Output file is not set!</source>
            <translation>未设置输出文件！</translation>
        </message>
    </context>
    <context>
        <name>U2::MuscleGObjectRunFromSchemaTask</name>
        <message>
            <location filename="../src/MuscleTask.cpp" line="621"/>
            <source>Workflow wrapper '%1'</source>
            <translation>工作流封装器 '%1'</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="634"/>
            <source>MUSCLE align '%1'</source>
            <translation>MUSCLE 比对 '%1'</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="637"/>
            <source>MUSCLE refine '%1'</source>
            <translation>MUSCLE 优化 '%1'</translation>
        </message>
    </context>
    <context>
        <name>U2::MuscleGObjectTask</name>
        <message>
            <location filename="../src/MuscleTask.cpp" line="406"/>
            <source>MUSCLE align '%1'</source>
            <translation>MUSCLE 比对 '%1'</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="409"/>
            <source>MUSCLE refine '%1'</source>
            <translation>MUSCLE 优化 '%1'</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="412"/>
            <source>MUSCLE add to profile '%1'</source>
            <translation>MUSCLE 添加到概形 '%1'</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="415"/>
            <source>MUSCLE align profiles</source>
            <translation>MUSCLE 比对概形</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="418"/>
            <source>MUSCLE align rows to alignment: %1</source>
            <translation>MUSCLE 将序列对齐到比对：%1</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="465"/>
            <source>MsaObject has been changed</source>
            <translation>MsaObject 已更改</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="502"/>
            <source>Illegal number of sequences in the MUSCLE alignment result</source>
            <translation>MUSCLE 比对结果中序列数无效</translation>
        </message>
    </context>
    <context>
        <name>U2::MuscleMSAEditorContext</name>
        <message>
            <location filename="../src/MusclePlugin.cpp" line="136"/>
            <source>Align with MUSCLE…</source>
            <translation>用 MUSCLE 比对…</translation>
        </message>
        <message>
            <location filename="../src/MusclePlugin.cpp" line="142"/>
            <source>Align sequences to alignment with MUSCLE…</source>
            <translation>用 MUSCLE 将序列对齐到比对…</translation>
        </message>
        <message>
            <location filename="../src/MusclePlugin.cpp" line="148"/>
            <source>Align alignment to alignment with MUSCLE…</source>
            <translation>用 MUSCLE 将比对对齐到比对…</translation>
        </message>
        <message>
            <location filename="../src/MusclePlugin.cpp" line="154"/>
            <source>Align selected sequences to alignment with MUSCLE…</source>
            <translation>用 MUSCLE 将所选序列对齐到比对…</translation>
        </message>
        <message>
            <location filename="../src/MusclePlugin.cpp" line="213"/>
            <source>Select file with sequences</source>
            <translation>选择含序列的文件</translation>
        </message>
        <message>
            <location filename="../src/MusclePlugin.cpp" line="231"/>
            <source>Select file with alignment</source>
            <translation>选择含比对的文件</translation>
        </message>
    </context>
    <context>
        <name>U2::MuscleParallelTask</name>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="41"/>
            <source>MuscleParallelTask</source>
            <translation>MuscleParallelTask</translation>
        </message>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="51"/>
            <source>There is not enough memory to align these sequences with MUSCLE. Required memory size: %1 Mb</source>
            <translation>内存不足以用 MUSCLE 比对这些序列。所需内存：%1 Mb</translation>
        </message>
    </context>
    <context>
        <name>U2::MusclePlugin</name>
        <message>
            <location filename="../src/MusclePlugin.cpp" line="63"/>
            <source>MUSCLE</source>
            <translation>MUSCLE</translation>
        </message>
        <message>
            <location filename="../src/MusclePlugin.cpp" line="64"/>
            <source>A port of MUSCLE package for multiple sequence alignment. Check http://www.drive5.com/muscle/ for the original version</source>
            <translation>MUSCLE 多序列比对工具的移植版本。请访问 http://www.drive5.com/muscle/ 查看原版</translation>
        </message>
        <message>
            <location filename="../src/MusclePlugin.cpp" line="71"/>
            <source>Align with MUSCLE…</source>
            <translation>用 MUSCLE 比对…</translation>
        </message>
    </context>
    <context>
        <name>U2::MusclePrepareTask</name>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="101"/>
            <source>Preparing MUSCLE alignment...</source>
            <translation>正在准备 MUSCLE 比对…</translation>
        </message>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="108"/>
            <source>Internal parallel MUSCLE error: %1</source>
            <translation>内部并行 MUSCLE 错误：%1</translation>
        </message>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="116"/>
            <source>MUSCLE prepared successfully</source>
            <translation>MUSCLE 准备完成</translation>
        </message>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="149"/>
            <source>No sequences in input file</source>
            <translation>输入文件中无序列</translation>
        </message>
    </context>
    <context>
        <name>U2::MuscleTask</name>
        <message>
            <location filename="../src/MuscleTask.cpp" line="70"/>
            <source>MUSCLE alignment</source>
            <translation>MUSCLE 比对</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="79"/>
            <source>MUSCLE alignment started</source>
            <translation>MUSCLE 比对已开始</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="100"/>
            <source>Incorrect region to align</source>
            <translation>待比对区域不正确</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="102"/>
            <source>Stopping MUSCLE task, because of error in Msa::mid function</source>
            <translation>MUSCLE 任务已停止，原因：Msa::mid 函数出错</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="121"/>
            <source>Performing MUSCLE alignment...</source>
            <translation>正在执行 MUSCLE 比对…</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="147"/>
            <source>MUSCLE alignment successfully finished</source>
            <translation>MUSCLE 比对成功完成</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="200"/>
            <source>Unexpected number of rows in the result multiple alignment!</source>
            <translation>结果多序列比对的行数异常！</translation>
        </message>
        <message>
            <location filename="../src/MuscleTask.cpp" line="259"/>
            <source>Failed to align rows with MUSCLE. Result number of rows does not match</source>
            <translation>MUSCLE 序列对齐失败，结果行数不匹配</translation>
        </message>
    </context>
    <context>
        <name>U2::MuscleWithExtFileSpecifySupportTask</name>
        <message>
            <location filename="../src/MuscleTask.cpp" line="520"/>
            <source>Run Muscle alignment task</source>
            <translation>运行 Muscle 比对任务</translation>
        </message>
    </context>
    <context>
        <name>U2::ProgressiveAlignTask</name>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="283"/>
            <source>ProgressiveAlignTask</source>
            <translation>ProgressiveAlignTask</translation>
        </message>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="303"/>
            <source>Internal parallel MUSCLE error: %1</source>
            <translation>内部并行 MUSCLE 错误：%1</translation>
        </message>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="312"/>
            <source>alignment "%1" Parallel MUSCLE Iter 1 accomplished. Time elapsed %2 ms</source>
            <translation>比对 "%1" 并行 MUSCLE 第 1 轮迭代完成。耗时 %2 ms</translation>
        </message>
    </context>
    <context>
        <name>U2::ProgressiveAlignWorker</name>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="363"/>
            <source>ProgressiveAlignWorker</source>
            <translation>ProgressiveAlignWorker</translation>
        </message>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="375"/>
            <source>Internal parallel MUSCLE error: %1</source>
            <translation>内部并行 MUSCLE 错误：%1</translation>
        </message>
    </context>
    <context>
        <name>U2::RefineTask</name>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="526"/>
            <source>RefineTask</source>
            <translation>RefineTask</translation>
        </message>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="547"/>
            <source>Internal parallel MUSCLE error: %1</source>
            <translation>内部并行 MUSCLE 错误：%1</translation>
        </message>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="553"/>
            <source>Can't allocate enough memory to perform aligning, try to use 64bit UGENE version</source>
            <translation>无法分配足够内存执行比对，请尝试使用 64 位 UGENE 版本</translation>
        </message>
    </context>
    <context>
        <name>U2::RefineTreeTask</name>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="479"/>
            <source>RefineTreeTask</source>
            <translation>RefineTreeTask</translation>
        </message>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="489"/>
            <source>Internal parallel MUSCLE error: %1</source>
            <translation>内部并行 MUSCLE 错误：%1</translation>
        </message>
    </context>
    <context>
        <name>U2::RefineWorker</name>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="602"/>
            <source>Internal parallel MUSCLE error: %1</source>
            <translation>内部并行 MUSCLE 错误：%1</translation>
        </message>
        <message>
            <location filename="../src/MuscleParallel.cpp" line="607"/>
            <source>Can't allocate enough memory to perform aligning, try to use 64bit UGENE version</source>
            <translation>无法分配足够内存执行比对，请尝试使用 64 位 UGENE 版本</translation>
        </message>
    </context>
</TS>
