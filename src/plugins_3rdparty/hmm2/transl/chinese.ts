<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="zh_CN">
    <context>
        <name>HMMBuildDialog</name>
        <message>
            <location filename="../src/u_build/HMMBuildDialog.ui"/>
            <source>...</source>
            <translation>…</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialog.ui"/>
            <source>HMM Build</source>
            <translation>HMM 概形</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialog.ui"/>
            <source>Multiple alignment file:</source>
            <translation>多序列比对文件：</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialog.ui"/>
            <source>File to save HMM profile:</source>
            <translation>保存 HMM 概形的文件：</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialog.ui"/>
            <source>Expert options</source>
            <translation>高级选项</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialog.ui"/>
            <source>Name can be any string of non-whitespace characters (e.g. one ”word”).</source>
            <translation>名称可以是任意非空白字符字符串（例如一个"词"）。</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialog.ui"/>
            <source>Name this HMM:</source>
            <translation>为此 HMM 命名：</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialog.ui"/>
            <source>
             By default, the model is configured to find one or more nonoverlapping alignments to the complete model:
             multiple global alignments with respect to the model, and local with respect to the sequence
         </source>
            <translation>
             默认情况下，模型被配置为查找一个或多个与完整模型不重叠的比对：
             相对于模型为全局多序列比对，相对于序列为局部比对
         </translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialog.ui"/>
            <source>Default (hmmls) behaviour:</source>
            <translation>默认（hmmls）行为：</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialog.ui"/>
            <source>
             Configure the model for finding multiple domains per sequence, where each domain can be a local (fragmentary) alignment.
             This is analogous to the old hmmfs program of HMMER 1.
         </source>
            <translation>
             将模型配置为在每个序列中查找多个结构域，每个结构域可以是局部（片段）比对。
             这类似于 HMMER 1 中的旧版 hmmfs 程序。
         </translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialog.ui"/>
            <source>Emulate hmmfs behaviour:</source>
            <translation>模拟 hmmfs 行为：</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialog.ui"/>
            <source>
             Configure the model for finding a single global alignment to a target sequence,
             analogous to the old hmms program of HMMER 1.
         </source>
            <translation>
             将模型配置为查找与目标序列的单个全局比对，
             类似于 HMMER 1 中的旧版 hmms 程序。
         </translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialog.ui"/>
            <source>Emulate hmms behaviour:</source>
            <translation>模拟 hmms 行为：</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialog.ui"/>
            <source>
             Configure the model for finding a single local alignment per target sequence.
             This is analogous to the standard Smith/Waterman algorithm or the hmmsw program of HMMER 1.
         </source>
            <translation>
             将模型配置为在每条目标序列中查找单个局部比对。
             这类似于标准的 Smith/Waterman 算法或 HMMER 1 中的 hmmsw 程序。
         </translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialog.ui"/>
            <source>Emulate hmmsw behaviour:</source>
            <translation>模拟 hmmsw 行为：</translation>
        </message>
    </context>
    <context>
        <name>HMMBuildWorker</name>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="104"/>
            <source>Fix the length of the random sequences to &lt;n&gt;, where &lt;n&gt; is a positive (and reasonably sized) integer. &lt;p&gt;The default is instead to generate sequences with a variety of different lengths, controlled by a Gaussian (normal) distribution.</source>
            <translation>将随机序列长度固定为 &lt;n&gt;，其中 &lt;n&gt; 为正的（且大小合理的）整数。&lt;p&gt;默认情况下，生成具有多种不同长度的序列，由高斯（正态）分布控制。</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="107"/>
            <source>Mean length of the synthetic sequences, positive real number. The default value is 325.</source>
            <translation>合成序列的平均长度，正实数。默认值为 325。</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="108"/>
            <source>Number of synthetic sequences. If &lt;n&gt; is less than about 1000, the fit to the EVD may fail. &lt;p&gt;Higher numbers of &lt;n&gt; will give better determined EVD parameters. &lt;p&gt;The default is 5000; it was empirically chosen as a tradeoff between accuracy and computation time.</source>
            <translation>合成序列的数量。如果 &lt;n&gt; 小于约 1000，EVD 拟合可能会失败。&lt;p&gt;较大的 &lt;n&gt; 值将给出更确定的 EVD 参数。&lt;p&gt;默认值为 5000，是经验上在精度与计算时间之间权衡选定的。</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="112"/>
            <source>Standard deviation of the synthetic sequence length. A positive number. &lt;p&gt;The default is 200. Note that the Gaussian is left-truncated so that no sequences have lengths &lt;= 0.</source>
            <translation>合成序列长度的标准差。正数。&lt;p&gt;默认值为 200。注意高斯分布为左截断，因此不存在长度 &lt;= 0 的序列。</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="115"/>
            <source>The random seed, where &lt;n&gt; is a positive integer. &lt;p&gt;The default is to use time() to generate a different seed for each run, &lt;p&gt;which means that two different runs of hmmcalibrate on the same HMM will give slightly different results. &lt;p&gt;You can use this option to generate reproducible results for different hmmcalibrate runs on the same HMM.</source>
            <translation>随机种子，其中 &lt;n&gt; 为正整数。&lt;p&gt;默认使用 time() 为每次运行生成不同的种子，&lt;p&gt;这意味着对同一 HMM 进行两次不同的 hmmcalibrate 运行会得到略有不同的结果。&lt;p&gt;您可以使用此选项为同一 HMM 的不同 hmmcalibrate 运行生成可复现的结果。</translation>
        </message>
    </context>
    <context>
        <name>HMMCalibrateDialog</name>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialog.ui"/>
            <source>HMM file: </source>
            <translation>HMM 文件： </translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialog.ui"/>
            <source>...</source>
            <translation>…</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialog.ui"/>
            <source>Expert options</source>
            <translation>高级选项</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialog.ui"/>
            <source>
             Fix the length of the random sequences to n
                 , where n is a positive (and reasonably sized) integer. 
The default is instead to generate sequences with a variety of different lengths, controlled by a Gaussian (normal) distribution.</source>
            <translation>
             将随机序列长度固定为 n
                 ，其中 n 为正的（且大小合理的）整数。
默认情况下，生成具有多种不同长度的序列，由高斯（正态）分布控制。</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialog.ui"/>
            <source>Fix the length of the random sequences to:</source>
            <translation>固定随机序列长度为：</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialog.ui"/>
            <source>Mean length of the synthetic sequences:</source>
            <translation>合成序列平均长度：</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialog.ui"/>
            <source>
             Number of synthetic sequences.
             If n is less than about 1000, the fit to the EVD may fail
             Higher numbers of n will give better determined EVD parameters. 
             The default is 5000; it was empirically chosen as a tradeoff between accuracy and computation time.</source>
            <translation>
             合成序列的数量。
             如果 n 小于约 1000，EVD 拟合可能会失败
             较大的 n 值将给出更确定的 EVD 参数。
             默认值为 5000，是经验上在精度与计算时间之间权衡选定的。</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialog.ui"/>
            <source>Number of synthetic sequences:</source>
            <translation>合成序列数量：</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialog.ui"/>
            <source>
             Standard deviation of the synthetic sequence length.
             A positive number. The default is 200.
             Note that the Gaussian is left-truncated so that no sequences have lengths less or equal 0.
         </source>
            <translation>
             合成序列长度的标准差。
             正数。默认值为 200。
             注意高斯分布为左截断，因此不存在长度小于或等于 0 的序列。
         </translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialog.ui"/>
            <source>Standard deviation:</source>
            <translation>标准差：</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialog.ui"/>
            <source>
             The random seed, where n is a positive integer. 
             The default is to use time() to generate a different seed for each run, 
             which means that two different runs of hmmcalibrate on the same HMM will give slightly different results. 
             You can use this option to generate reproducible results for different hmmcalibrate runs on the same HMM.</source>
            <translation>
             随机种子，其中 n 为正整数。
             默认使用 time() 为每次运行生成不同的种子，
             这意味着在同一个 HMM 上运行两次 hmmcalibrate 会得到略有不同的结果。
             可以使用此选项为在同一个 HMM 上运行不同次 hmmcalibrate 生成可复现的结果。</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialog.ui"/>
            <source>Random seed:</source>
            <translation>随机种子：</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialog.ui"/>
            <source>Save calibrated profile to file</source>
            <translation>保存已校准概形到文件</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialog.ui"/>
            <source>Save calibrated profile to file:</source>
            <translation>保存已校准概形到文件：</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialog.ui"/>
            <source>HMM Calibrate</source>
            <translation>HMM 校准</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialog.ui"/>
            <source>Mean length of the synthetic sequences, positive real number. The default value is 325.</source>
            <translation>合成序列的平均长度，正实数。默认值为 325。</translation>
        </message>
    </context>
    <context>
        <name>HMMSearchDialog</name>
        <message>
            <location filename="../src/u_search/HMMSearchDialog.ui"/>
            <source>HMM Search</source>
            <translation>HMM 搜索</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialog.ui"/>
            <source>File with HMM profile:</source>
            <translation>HMM 概形文件：</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialog.ui"/>
            <source>...</source>
            <translation>…</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialog.ui"/>
            <source>Expert options</source>
            <translation>高级选项</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialog.ui"/>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="92"/>
            <source>E-value filtering can be used to exclude low-probability hits from result.</source>
            <translation>E 值筛选可用于从结果中排除低概率命中。</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialog.ui"/>
            <source>Filter results with E-value greater then:</source>
            <translation>排除 E 值高于以下阈值的结果：</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialog.ui"/>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="93"/>
            <source>Score based filtering is an alternative to E-value filtering to exclude low-probability hits from result.</source>
            <translation>基于得分的筛选是 E 值筛选的替代方式，用于从结果中排除低概率命中。</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialog.ui"/>
            <source>Filter results with Score lower than:</source>
            <translation>排除得分低于以下阈值的结果：</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialog.ui"/>
            <source>Calculate the E-value scores as if we had seen a sequence database of &lt;n&gt; sequences.</source>
            <translation>按如同见过含 &lt;n&gt; 条序列的数据库来计算 E 值。</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialog.ui"/>
            <source>Number of sequences in dababase:</source>
            <translation>数据库中序列数：</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialog.ui"/>
            <source>Variants of algorithm</source>
            <translation>算法变体</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialog.ui"/>
            <source>1E</source>
            <translation>1E</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialog.ui"/>
            <source>Algorithm</source>
            <translation>算法</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="91"/>
            <source>Calculate the E-value scores as if we had seen a sequence database of &amp;lt;n&amp;gt; sequences.</source>
            <translation>计算 E 值分数，就好像我们查看了一个包含 &amp;lt;n&amp;gt; 条序列的序列数据库。</translation>
        </message>
    </context>
    <context>
        <name>QObject</name>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="70"/>
            <source>HMM Profile</source>
            <translation>HMM 概形</translation>
        </message>
    </context>
    <context>
        <name>U2::GTest_uHMMERCalibrate</name>
        <message>
            <location filename="../src/u_tests/uhmmerTests.cpp" line="569"/>
            <source>uhmmer-calibrate-subtask</source>
            <translation>HMM 配置文件校准</translation>
        </message>
    </context>
    <context>
        <name>U2::HMM2QDActor</name>
        <message>
            <location filename="../src/u_search/HMMSearchQDActor.cpp" line="66"/>
            <location filename="../src/u_search/HMMSearchQDActor.cpp" line="151"/>
            <source>HMM2</source>
            <translation>HMM2</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchQDActor.cpp" line="77"/>
            <source>QD HMM2 search</source>
            <translation>QD HMM2 搜索</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchQDActor.cpp" line="83"/>
            <source>Power of e-value must be less or equal to zero. Using default value: 1e-1</source>
            <translation>E 值幂次必须小于或等于零。使用默认值：1e-1</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchQDActor.cpp" line="152"/>
            <source>Searches HMM signals in a sequence with one or more profile HMM2 and saves the results as annotations.</source>
            <translation>使用一个或多个概形 HMM2 在序列中搜索 HMM 信号，并将结果保存为注释。</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchQDActor.cpp" line="158"/>
            <source>Profile HMM</source>
            <translation>概形 HMM</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchQDActor.cpp" line="159"/>
            <source>Semicolon-separated list of input HMM files.</source>
            <translation>以分号分隔的输入 HMM 文件列表。</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchQDActor.cpp" line="162"/>
            <source>Min Length</source>
            <translation>最小长度</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchQDActor.cpp" line="163"/>
            <source>Minimum length of a result region.</source>
            <translation>结果区域的最小长度。</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchQDActor.cpp" line="166"/>
            <source>Max Length</source>
            <translation>最大长度</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchQDActor.cpp" line="167"/>
            <source>Maximum length of a result region.</source>
            <translation>结果区域的最大长度。</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchQDActor.cpp" line="170"/>
            <source>Filter by High E-value</source>
            <translation>按高 E 值筛选</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchQDActor.cpp" line="171"/>
            <source>Reports domains &amp;lt;= this E-value threshold in output.</source>
            <translation>在输出中报告 E 值 &amp;lt;= 此阈值的结构域。</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchQDActor.cpp" line="175"/>
            <source>Filter by Low Score</source>
            <translation>按低得分筛选</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchQDActor.cpp" line="176"/>
            <source>Reports domains &amp;gt;= this score cutoff in output.</source>
            <translation>在输出中报告评分 &amp;gt;= 此阈值的结构域。</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchQDActor.cpp" line="179"/>
            <source>Number of Sequences</source>
            <translation>序列数量</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchQDActor.cpp" line="180"/>
            <source>Specifies number of significant sequences. It is used for domain E-value calculations.</source>
            <translation>指定显著序列数量。用于结构域 E 值计算。</translation>
        </message>
    </context>
    <context>
        <name>U2::HMMADVContext</name>
        <message>
            <location filename="../src/uHMMPlugin.cpp" line="248"/>
            <source>Find HMM signals with HMMER2...</source>
            <translation>用 HMMER2 查找 HMM 信号…</translation>
        </message>
        <message>
            <location filename="../src/uHMMPlugin.cpp" line="265"/>
            <source>Error</source>
            <translation>错误</translation>
        </message>
        <message>
            <location filename="../src/uHMMPlugin.cpp" line="265"/>
            <source>No sequences found</source>
            <translation>未找到序列</translation>
        </message>
    </context>
    <context>
        <name>U2::HMMBuildDialogController</name>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="56"/>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="162"/>
            <source>Build</source>
            <translation>构建</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="57"/>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="163"/>
            <source>Close</source>
            <translation>关闭</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="78"/>
            <source>Select file with alignment</source>
            <translation>选择比对文件</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="181"/>
            <source>Select file with HMM profile</source>
            <translation>选择 HMM 概形文件</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="100"/>
            <source>Incorrect alignment file!</source>
            <translation>比对文件不正确！</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="105"/>
            <source>Incorrect HMM file!</source>
            <translation>HMM 文件不正确！</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="121"/>
            <source>Error</source>
            <translation>错误</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="130"/>
            <source>Starting build process</source>
            <translation>开始构建过程</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="133"/>
            <source>Hide</source>
            <translation>隐藏</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="134"/>
            <source>Cancel</source>
            <translation>取消</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="156"/>
            <source>HMM build finished with errors: %1</source>
            <translation>HMM 构建完成，存在错误：%1</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="158"/>
            <source>HMM build canceled</source>
            <translation>HMM 构建已取消</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="160"/>
            <source>HMM build finished successfully!</source>
            <translation>HMM 构建成功完成！</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="171"/>
            <source>Progress: %1%</source>
            <translation>进度：%1%</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="184"/>
            <source>HMM models</source>
            <translation>HMM 模型</translation>
        </message>
    </context>
    <context>
        <name>U2::HMMBuildTask</name>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="328"/>
            <source>Build HMM profile '%1'</source>
            <translation>构建 HMM 概形 '%1'</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="345"/>
            <source>Multiple alignment is empty</source>
            <translation>多序列比对为空</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="349"/>
            <source>Multiple alignment is of 0 length</source>
            <translation>多序列比对长度为 0</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="354"/>
            <source>Invalid alphabet! Only amino and nucleic alphabets are supported</source>
            <translation>字母表无效！仅支持氨基酸和核苷酸字母表</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="362"/>
            <source>Error creating MSA structure</source>
            <translation>创建多序列比对结构时出错</translation>
        </message>
    </context>
    <context>
        <name>U2::HMMBuildToFileTask</name>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="310"/>
            <source>none</source>
            <translation>无</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="198"/>
            <source>Build HMM profile '%1' -&gt; '%2'</source>
            <translation>构建 HMM 概形 '%1' -&gt; '%2'</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="211"/>
            <source>Error reading alignment file</source>
            <translation>读取比对文件时出错</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="224"/>
            <source>Build HMM profile to '%1'</source>
            <translation>构建 HMM 概形到 '%1'</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="248"/>
            <source>Incorrect input file</source>
            <translation>输入文件不正确</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="253"/>
            <source>Alignment object not found!</source>
            <translation>未找到比对对象！</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="295"/>
            <source>Source alignment</source>
            <translation>源比对</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="296"/>
            <source>Profile name</source>
            <translation>概形名称</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="298"/>
            <source>Task was not finished</source>
            <translation>任务未完成</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="303"/>
            <source>Profile file</source>
            <translation>概形文件</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildDialogController.cpp" line="304"/>
            <source>Expert options</source>
            <translation>高级选项</translation>
        </message>
    </context>
    <context>
        <name>U2::HMMCalibrateDialogController</name>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="47"/>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="145"/>
            <source>Calibrate</source>
            <translation>校准</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="48"/>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="146"/>
            <source>Close</source>
            <translation>关闭</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="60"/>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="163"/>
            <source>Select file with HMM model</source>
            <translation>选择 HMM 模型文件</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="81"/>
            <source>Incorrect HMM file!</source>
            <translation>HMM 文件不正确！</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="87"/>
            <source>Illegal fixed length value!</source>
            <translation>固定长度值非法！</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="104"/>
            <source>Invalid output file name</source>
            <translation>输出文件名无效</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="110"/>
            <source>Error</source>
            <translation>错误</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="120"/>
            <source>Starting calibration process</source>
            <translation>正在启动校准</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="123"/>
            <source>Hide</source>
            <translation>隐藏</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="124"/>
            <source>Cancel</source>
            <translation>取消</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="139"/>
            <source>Calibration finished with errors: %1</source>
            <translation>校准完成，存在错误：%1</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="141"/>
            <source>Calibration was cancelled</source>
            <translation>校准已取消</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="143"/>
            <source>Calibration finished successfully!</source>
            <translation>校准成功！</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="153"/>
            <source>Progress: %1%</source>
            <translation>进度：%1%</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateDialogController.cpp" line="166"/>
            <source>HMM models</source>
            <translation>HMM 模型</translation>
        </message>
    </context>
    <context>
        <name>U2::HMMCalibrateParallelSubTask</name>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateTask.cpp" line="130"/>
            <source>Parallel HMM calibration subtask</source>
            <translation>并行 HMM 校准子任务</translation>
        </message>
    </context>
    <context>
        <name>U2::HMMCalibrateParallelTask</name>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateTask.cpp" line="32"/>
            <source>HMM calibrate '%1'</source>
            <translation>HMM 校准 '%1'</translation>
        </message>
    </context>
    <context>
        <name>U2::HMMCalibrateTask</name>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateTask.cpp" line="15"/>
            <source>HMM calibrate '%1'</source>
            <translation>HMM 校准 '%1'</translation>
        </message>
    </context>
    <context>
        <name>U2::HMMCalibrateToFileTask</name>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateTask.cpp" line="150"/>
            <source>HMM calibrate '%1'</source>
            <translation>HMM 校准 '%1'</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateTask.cpp" line="172"/>
            <source>HMMReadTask didn't generate "hmm" object, stop.</source>
            <translation>HMMReadTask 未生成 "hmm" 对象，停止。</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateTask.cpp" line="192"/>
            <source>Source profile</source>
            <translation>源概形</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateTask.cpp" line="195"/>
            <source>Task was not finished</source>
            <translation>任务未完成</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateTask.cpp" line="200"/>
            <source>Result profile</source>
            <translation>结果概形</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateTask.cpp" line="201"/>
            <source>Expert options</source>
            <translation>专家选项</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateTask.cpp" line="203"/>
            <source>Number of random sequences to sample</source>
            <translation>随机序列采样数</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateTask.cpp" line="204"/>
            <source>Random number seed</source>
            <translation>随机数种子</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateTask.cpp" line="205"/>
            <source>Mean of length distribution</source>
            <translation>长度分布均值</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateTask.cpp" line="206"/>
            <source>Standard deviation of length distribution</source>
            <translation>长度分布标准差</translation>
        </message>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateTask.cpp" line="208"/>
            <source>Calculated evidence (mu , lambda)</source>
            <translation>计算证据 (mu, lambda)</translation>
        </message>
    </context>
    <context>
        <name>U2::HMMCreateWPoolTask</name>
        <message>
            <location filename="../src/u_calibrate/HMMCalibrateTask.cpp" line="93"/>
            <source>Initialize parallel context</source>
            <translation>初始化并行上下文</translation>
        </message>
    </context>
    <context>
        <name>U2::HMMIO</name>
        <message>
            <location filename="../src/HMMIO.cpp" line="221"/>
            <location filename="../src/HMMIO.cpp" line="241"/>
            <location filename="../src/HMMIO.cpp" line="410"/>
            <location filename="../src/HMMIO.cpp" line="416"/>
            <location filename="../src/HMMIO.cpp" line="442"/>
            <location filename="../src/HMMIO.cpp" line="473"/>
            <location filename="../src/HMMIO.cpp" line="498"/>
            <source>Illegal line</source>
            <translation>非法行</translation>
        </message>
        <message>
            <location filename="../src/HMMIO.cpp" line="228"/>
            <source>File format is not supported</source>
            <translation>不支持的文件格式</translation>
        </message>
        <message>
            <location filename="../src/HMMIO.cpp" line="296"/>
            <location filename="../src/HMMIO.cpp" line="301"/>
            <location filename="../src/HMMIO.cpp" line="308"/>
            <location filename="../src/HMMIO.cpp" line="313"/>
            <location filename="../src/HMMIO.cpp" line="320"/>
            <location filename="../src/HMMIO.cpp" line="325"/>
            <location filename="../src/HMMIO.cpp" line="332"/>
            <location filename="../src/HMMIO.cpp" line="338"/>
            <location filename="../src/HMMIO.cpp" line="347"/>
            <location filename="../src/HMMIO.cpp" line="352"/>
            <location filename="../src/HMMIO.cpp" line="364"/>
            <location filename="../src/HMMIO.cpp" line="373"/>
            <location filename="../src/HMMIO.cpp" line="378"/>
            <location filename="../src/HMMIO.cpp" line="422"/>
            <location filename="../src/HMMIO.cpp" line="427"/>
            <location filename="../src/HMMIO.cpp" line="431"/>
            <location filename="../src/HMMIO.cpp" line="448"/>
            <location filename="../src/HMMIO.cpp" line="452"/>
            <location filename="../src/HMMIO.cpp" line="457"/>
            <location filename="../src/HMMIO.cpp" line="464"/>
            <location filename="../src/HMMIO.cpp" line="479"/>
            <location filename="../src/HMMIO.cpp" line="488"/>
            <location filename="../src/HMMIO.cpp" line="504"/>
            <location filename="../src/HMMIO.cpp" line="512"/>
            <location filename="../src/HMMIO.cpp" line="519"/>
            <location filename="../src/HMMIO.cpp" line="524"/>
            <source>Invalid file structure near %1</source>
            <translation>%1 附近文件结构无效</translation>
        </message>
        <message>
            <location filename="../src/HMMIO.cpp" line="358"/>
            <source>ALPH must precede NULE in HMM save files</source>
            <translation>HMM 保存文件中 ALPH 必须位于 NULE 之前</translation>
        </message>
        <message>
            <location filename="../src/HMMIO.cpp" line="265"/>
            <location filename="../src/HMMIO.cpp" line="393"/>
            <location filename="../src/HMMIO.cpp" line="397"/>
            <source>Value is illegal: %1</source>
            <translation>值非法：%1</translation>
        </message>
        <message>
            <location filename="../src/HMMIO.cpp" line="71"/>
            <source>Alphabet is not set</source>
            <translation>未设置字母表</translation>
        </message>
        <message>
            <location filename="../src/HMMIO.cpp" line="226"/>
            <source>Model "%1" is a HMMER3 model, it can't be used with HMMER2.</source>
            <translation>模型 "%1" 是 HMMER3 模型，不能用于 HMMER2。</translation>
        </message>
        <message>
            <location filename="../src/HMMIO.cpp" line="401"/>
            <source>Value is not set for '%1'</source>
            <translation>'%1' 的值未设置</translation>
        </message>
        <message>
            <location filename="../src/HMMIO.cpp" line="538"/>
            <source>No '//' symbol found</source>
            <translation>未找到 '//' 符号</translation>
        </message>
        <message>
            <location filename="../src/HMMIO.cpp" line="656"/>
            <source>HMM models</source>
            <translation>HMM 模型</translation>
        </message>
    </context>
    <context>
        <name>U2::HMMMSAEditorContext</name>
        <message>
            <location filename="../src/uHMMPlugin.cpp" line="208"/>
            <source>Build HMMER2 profile</source>
            <translation>构建 HMMER2 概形</translation>
        </message>
    </context>
    <context>
        <name>U2::HMMReadTask</name>
        <message>
            <location filename="../src/HMMIO.cpp" line="670"/>
            <source>Read HMM profile '%1'.</source>
            <translation>读取 HMM 概形 '%1'。</translation>
        </message>
    </context>
    <context>
        <name>U2::HMMSearchDialogController</name>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="116"/>
            <source>Select file with HMM model</source>
            <translation>选择 HMM 模型文件</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="133"/>
            <source>HMM file not set!</source>
            <translation>未设置 HMM 文件！</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="149"/>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="155"/>
            <source>Error</source>
            <translation>错误</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="155"/>
            <source>Cannot create an annotation object. Please check settings</source>
            <translation>无法创建注释对象，请检查设置</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="169"/>
            <source>Starting search process</source>
            <translation>正在启动搜索</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="172"/>
            <source>Hide</source>
            <translation>隐藏</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="173"/>
            <source>Cancel</source>
            <translation>取消</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="188"/>
            <source>HMM search finished with error: %1</source>
            <translation>HMM 搜索出错：%1</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="190"/>
            <source>HMM search finished successfully!</source>
            <translation>HMM 搜索成功完成！</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="200"/>
            <source>Progress: %1%</source>
            <translation>进度：%1%</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="69"/>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="192"/>
            <source>Search</source>
            <translation>搜索</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="70"/>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="193"/>
            <source>Close</source>
            <translation>关闭</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="84"/>
            <source>SSE optimized</source>
            <translation>SSE 优化</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="85"/>
            <source>Conservative</source>
            <translation>保守</translation>
        </message>
    </context>
    <context>
        <name>U2::HMMSearchTask</name>
        <message>
            <location filename="../src/u_search/HMMSearchTask.cpp" line="44"/>
            <source>HMM Search</source>
            <translation>HMM 搜索</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchTask.cpp" line="257"/>
            <source>Invalid HMM alphabet!</source>
            <translation>HMM 字母表无效！</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchTask.cpp" line="261"/>
            <source>Invalid sequence alphabet!</source>
            <translation>序列字母表无效！</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchTask.cpp" line="289"/>
            <source>Amino translation is not available for the sequence alphabet!</source>
            <translation>该序列字母表不支持氨基酸翻译！</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchTask.cpp" line="322"/>
            <source>Parallel HMM search</source>
            <translation>并行 HMM 搜索</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchTask.cpp" line="37"/>
            <source>HMM search with '%1'</source>
            <translation>使用 '%1' 进行 HMM 搜索</translation>
        </message>
    </context>
    <context>
        <name>U2::HMMSearchToAnnotationsTask</name>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="218"/>
            <source>HMM search, file '%1'</source>
            <translation>HMM 搜索，文件 '%1'</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="224"/>
            <source>RAW alphabet is not supported!</source>
            <translation>不支持 RAW 字母表！</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="240"/>
            <source>Annotation object was removed</source>
            <translation>注释对象已被删除</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="267"/>
            <source>HMM profile used</source>
            <translation>使用的 HMM 概形</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="270"/>
            <source>Task was not finished</source>
            <translation>任务未完成</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="275"/>
            <source>Result annotation table</source>
            <translation>结果注释表</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="276"/>
            <source>Result annotation group</source>
            <translation>结果注释分组</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="277"/>
            <source>Result annotation name</source>
            <translation>结果注释名称</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchDialogController.cpp" line="280"/>
            <source>Results count</source>
            <translation>结果数量</translation>
        </message>
    </context>
    <context>
        <name>U2::HMMWriteTask</name>
        <message>
            <location filename="../src/HMMIO.cpp" line="689"/>
            <source>Write HMM profile '%1'</source>
            <translation>写入 HMM 概形 '%1'</translation>
        </message>
    </context>
    <context>
        <name>U2::LocalWorkflow::HMMBuildPrompter</name>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="210"/>
            <source>For each MSA from &lt;u&gt;%1&lt;/u&gt;,</source>
            <translation>对来自 &lt;u&gt;%1&lt;/u&gt; 的每个 MSA，</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="214"/>
            <source> and calibrate</source>
            <translation> 并校准</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="216"/>
            <source>default</source>
            <translation>默认</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="216"/>
            <source>custom</source>
            <translation>自定义</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="218"/>
            <source>%1 build%2 HMM profile using &lt;u&gt;%3&lt;/u&gt; settings.</source>
            <translation>%1 使用 &lt;u&gt;%3&lt;/u&gt; 设置构建%2 HMM 概形。</translation>
        </message>
    </context>
    <context>
        <name>U2::LocalWorkflow::HMMBuildWorker</name>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="328"/>
            <source>Built HMM profile</source>
            <translation>已构建 HMM 概形</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="334"/>
            <source>Calibrated HMM profile</source>
            <translation>已校准 HMM 概形</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="137"/>
            <source>HMM2 Build</source>
            <translation>HMM2 构建</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="82"/>
            <source>HMM profile</source>
            <translation>HMM 概形</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="92"/>
            <source>HMM strategy</source>
            <translation>HMM 策略</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="92"/>
            <source>Specifies kind of alignments you want to allow.</source>
            <translation>指定允许接受的比对类型。</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="93"/>
            <source>Profile name</source>
            <translation>概形名称</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="93"/>
            <source>Descriptive name of the HMM profile.</source>
            <translation>HMM 概形的描述性名称。</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="100"/>
            <source>Calibrate profile</source>
            <translation>校准概形</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="102"/>
            <source>Parallel calibration</source>
            <translation>并行校准</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="104"/>
            <source>Fixed length of samples</source>
            <translation>固定样本长度</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="107"/>
            <source>Mean length of samples</source>
            <translation>样本平均长度</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="108"/>
            <source>Number of samples</source>
            <translation>样本数量</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="112"/>
            <source>Standard deviation</source>
            <translation>标准差</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="115"/>
            <source>Random seed</source>
            <translation>随机种子</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="184"/>
            <source>Default</source>
            <translation>默认</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="249"/>
            <source>Incorrect value for seed parameter</source>
            <translation>种子参数值不正确</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="267"/>
            <source>Schema name not specified. Using default value: '%1'</source>
            <translation>未指定模式名称。使用默认值：'%1'</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="81"/>
            <source>Input MSA</source>
            <translation>输入多序列比对</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="81"/>
            <source>Input multiple sequence alignment for building statistical model.</source>
            <translation>用于构建统计模型的输入多序列比对。</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="82"/>
            <source>Produced HMM profile</source>
            <translation>生成的 HMM 概形</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="100"/>
            <source>Enables/disables optional profile calibration.&lt;p&gt;An empirical HMM calibration costs time but it only has to be done once per model, and can greatly increase the sensitivity of a database search.</source>
            <translation>启用/禁用可选的概形校准。&lt;p&gt;经验性 HMM 校准耗时，但每个模型只需执行一次，可大幅提高数据库搜索的灵敏度。</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="102"/>
            <source>Number of parallel threads that the calibration will run in.</source>
            <translation>校准运行所使用的并行线程数。</translation>
        </message>
        <message>
            <location filename="../src/u_build/HMMBuildWorker.cpp" line="137"/>
            <source>Builds a HMM profile from a multiple sequence alignment.&lt;p&gt;The HMM profile is a statistical model which captures position-specific information about how conserved each column of the alignment is, and which residues are likely.</source>
            <translation>从多序列比对构建 HMM 概形。&lt;p&gt;HMM 概形是一种统计模型，可捕获比对中每一列的保守程度及各残基出现概率等位置特异性信息。</translation>
        </message>
    </context>
    <context>
        <name>U2::LocalWorkflow::HMMLib</name>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="73"/>
            <source>HMMER2 Tools</source>
            <translation>HMMER2 工具</translation>
        </message>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="63"/>
            <source>HMM Profile</source>
            <translation>HMM 概形</translation>
        </message>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="133"/>
            <location filename="../src/HMMIOWorker.cpp" line="151"/>
            <source>HMM profile</source>
            <translation>HMM 概形</translation>
        </message>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="134"/>
            <source>Location</source>
            <translation>位置</translation>
        </message>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="159"/>
            <source>Read HMM2 Profile</source>
            <translation>读取 HMM2 概形</translation>
        </message>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="145"/>
            <source>Write HMM2 Profile</source>
            <translation>写入 HMM2 概形</translation>
        </message>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="133"/>
            <source>Input HMM profile</source>
            <translation>输入 HMM 概形</translation>
        </message>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="134"/>
            <source>Location hint for the target file.</source>
            <translation>目标文件位置提示。</translation>
        </message>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="145"/>
            <source>Saves all input HMM profiles to specified location.</source>
            <translation>将所有输入的隐马尔可夫模型概形保存到指定位置。</translation>
        </message>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="159"/>
            <source>Reads HMM profiles from file(s). The files can be local or Internet URLs.</source>
            <translation>从文件读取隐马尔可夫模型概形。文件可以是本地文件或网络 URL。</translation>
        </message>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="151"/>
            <source>Loaded HMM profile</source>
            <translation>已加载的隐马尔可夫模型概形</translation>
        </message>
    </context>
    <context>
        <name>U2::LocalWorkflow::HMMReadPrompter</name>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="171"/>
            <source>Read HMM profile(s) from %1.</source>
            <translation>从 %1 读取隐马尔可夫模型概形。</translation>
        </message>
    </context>
    <context>
        <name>U2::LocalWorkflow::HMMReader</name>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="240"/>
            <source>Loaded HMM profile from %1</source>
            <translation>已从 %1 加载隐马尔可夫模型概形</translation>
        </message>
    </context>
    <context>
        <name>U2::LocalWorkflow::HMMSearchPrompter</name>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="147"/>
            <source>For each sequence from &lt;u&gt;%1&lt;/u&gt;,</source>
            <translation>对于 &lt;u&gt;%1&lt;/u&gt; 中的每条序列，</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="151"/>
            <source>Use &lt;u&gt;default&lt;/u&gt; settings.</source>
            <translation>使用&lt;u&gt;默认&lt;/u&gt;设置。</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="151"/>
            <source>Use &lt;u&gt;custom&lt;/u&gt; settings.</source>
            <translation>使用&lt;u&gt;自定义&lt;/u&gt;设置。</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="153"/>
            <source>%1 HMM signals%2. %3&lt;br&gt;Output the list of found regions annotated as &lt;u&gt;%4&lt;/u&gt;.</source>
            <translation>%1 隐马尔可夫模型信号%2。%3&lt;br&gt;输出已注释为 &lt;u&gt;%4&lt;/u&gt; 的所找区域列表。</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="148"/>
            <source>using all profiles provided by &lt;u&gt;%1&lt;/u&gt;,</source>
            <translation>使用 &lt;u&gt;%1&lt;/u&gt; 提供的全部概形，</translation>
        </message>
    </context>
    <context>
        <name>U2::LocalWorkflow::HMMSearchWorker</name>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="236"/>
            <source>Bad sequence supplied to input: %1</source>
            <translation>输入中提供了无效序列：%1</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="260"/>
            <source>Found %1 HMM signals</source>
            <translation>找到 %1 个隐马尔可夫模型信号</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="74"/>
            <source>HMM profile</source>
            <translation>隐马尔可夫模型概形</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="75"/>
            <source>Input sequence</source>
            <translation>输入序列</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="76"/>
            <source>HMM annotations</source>
            <translation>隐马尔可夫模型注释</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="90"/>
            <source>Result annotation</source>
            <translation>结果注释</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="91"/>
            <source>Number of seqs</source>
            <translation>序列数量</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="92"/>
            <source>Filter by high E-value</source>
            <translation>按高 E 值筛选</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="93"/>
            <source>Filter by low score</source>
            <translation>按低得分筛选</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="101"/>
            <source>HMM2 Search</source>
            <translation>HMM2 搜索</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="179"/>
            <source>Power of e-value must be less or equal to zero. Using default value: 1e-1</source>
            <translation>E 值幂次必须小于或等于零。使用默认值：1e-1</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="188"/>
            <source>Value for attribute name is empty, default name used</source>
            <translation>属性名称值为空，已使用默认名称</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="232"/>
            <source>Find HMM signals in %1</source>
            <translation>在 %1 中查找隐马尔可夫模型信号</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="74"/>
            <source>HMM profile(s) to search with.</source>
            <translation>用于搜索的隐马尔可夫模型概形。</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="75"/>
            <source>An input sequence (nucleotide or protein) to search in.</source>
            <translation>要搜索的输入序列（核苷酸或蛋白质）。</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="76"/>
            <source>Annotations marking found similar sequence regions.</source>
            <translation>标记所找相似序列区域的注释。</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="90"/>
            <source>A name of the result annotations.</source>
            <translation>结果注释的名称。</translation>
        </message>
        <message>
            <location filename="../src/u_search/HMMSearchWorker.cpp" line="101"/>
            <source>Searches each input sequence for significantly similar sequence matches to all specified HMM profiles. In case several profiles were supplied, searches with all profiles one by one and outputs united set of annotations for each sequence.</source>
            <translation>搜索每条输入序列与所有指定隐马尔可夫模型概形之间的显著相似序列匹配。若提供了多个概形，则逐一用所有概形进行搜索，并为每条序列输出统一的注释集合。</translation>
        </message>
    </context>
    <context>
        <name>U2::LocalWorkflow::HMMWritePrompter</name>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="177"/>
            <source>unset</source>
            <translation>未设置</translation>
        </message>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="181"/>
            <source>Save HMM profile(s) from &lt;u&gt;%1&lt;/u&gt; to &lt;u&gt;%2&lt;/u&gt;.</source>
            <translation>保存 &lt;u&gt;%1&lt;/u&gt; 中的 HMM 概形至 &lt;u&gt;%2&lt;/u&gt;。</translation>
        </message>
    </context>
    <context>
        <name>U2::LocalWorkflow::HMMWriter</name>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="264"/>
            <source>Empty HMM passed for writing to %1</source>
            <translation>向 %1 写入空 HMM</translation>
        </message>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="264"/>
            <source>Unspecified URL for writing HMM</source>
            <translation>写入 HMM 的 URL 未指定</translation>
        </message>
        <message>
            <location filename="../src/HMMIOWorker.cpp" line="275"/>
            <source>Writing HMM profile to %1</source>
            <translation>正在将 HMM 概形写入 %1</translation>
        </message>
    </context>
    <context>
        <name>U2::UHMMBuild</name>
        <message>
            <location filename="../src/u_build/uhmmbuild.cpp" line="196"/>
            <source>bogus configuration choice</source>
            <translation>无效的配置选项</translation>
        </message>
    </context>
    <context>
        <name>U2::uHMMPlugin</name>
        <message>
            <location filename="../src/uHMMPlugin.cpp" line="75"/>
            <source>HMM2</source>
            <translation>HMM2</translation>
        </message>
        <message>
            <location filename="../src/uHMMPlugin.cpp" line="75"/>
            <source>Based on HMMER 2.3.2 package. Biological sequence analysis using profile hidden Markov models</source>
            <translation>基于 HMMER 2.3.2 软件包。使用概形隐马尔可夫模型进行生物序列分析</translation>
        </message>
        <message>
            <location filename="../src/uHMMPlugin.cpp" line="77"/>
            <source>Build HMM2 profile...</source>
            <translation>构建 HMM2 概形…</translation>
        </message>
        <message>
            <location filename="../src/uHMMPlugin.cpp" line="82"/>
            <source>Calibrate profile with HMMER2...</source>
            <translation>使用 HMMER2 校准概形…</translation>
        </message>
        <message>
            <location filename="../src/uHMMPlugin.cpp" line="87"/>
            <source>Search with HMMER2...</source>
            <translation>使用 HMMER2 搜索…</translation>
        </message>
        <message>
            <location filename="../src/uHMMPlugin.cpp" line="184"/>
            <source>Error</source>
            <translation>错误</translation>
        </message>
        <message>
            <location filename="../src/uHMMPlugin.cpp" line="184"/>
            <source>Error! Select sequence in Project view or open sequence view.</source>
            <translation>错误！请在项目视图中选择序列或打开序列查看器。</translation>
        </message>
    </context>
</TS>
