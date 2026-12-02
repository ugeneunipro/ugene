<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="zh_CN">
    <context>
        <name>U2::LocalWorkflow::CallVariantsPrompter</name>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="680"/>
            <source>unset</source>
            <translation>未设置</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="688"/>
            <source>For reference sequence from &lt;u&gt;%1&lt;/u&gt;,</source>
            <translation>参考序列来自 &lt;u&gt;%1&lt;/u&gt;，</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="691"/>
            <source>with assembly data provided by &lt;u&gt;%1&lt;/u&gt;</source>
            <translation>组装数据由 &lt;u&gt;%1&lt;/u&gt; 提供</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="693"/>
            <source>%1 call variants %2.</source>
            <translation>%1 检测 %2 的变异。</translation>
        </message>
    </context>
    <context>
        <name>U2::LocalWorkflow::CallVariantsTask</name>
        <message>
            <location filename="../src/AssemblySamtoolsMpileup.cpp" line="53"/>
            <source>Call variants for %1</source>
            <translation>检测 %1 的变异</translation>
        </message>
        <message>
            <location filename="../src/AssemblySamtoolsMpileup.cpp" line="61"/>
            <source>reference</source>
            <translation>参考序列</translation>
        </message>
        <message>
            <location filename="../src/AssemblySamtoolsMpileup.cpp" line="63"/>
            <source>assembly</source>
            <translation>组装</translation>
        </message>
        <message>
            <location filename="../src/AssemblySamtoolsMpileup.cpp" line="71"/>
            <source>The %1 file does not exist: %2</source>
            <translation>%1 文件不存在：%2</translation>
        </message>
        <message>
            <location filename="../src/AssemblySamtoolsMpileup.cpp" line="84"/>
            <source>No assembly files</source>
            <translation>无组装文件</translation>
        </message>
        <message>
            <location filename="../src/AssemblySamtoolsMpileup.cpp" line="89"/>
            <source>No dbi storage</source>
            <translation>无 dbi 存储</translation>
        </message>
        <message>
            <location filename="../src/AssemblySamtoolsMpileup.cpp" line="93"/>
            <source>No sequence URL</source>
            <translation>无序列 URL</translation>
        </message>
        <message>
            <location filename="../src/AssemblySamtoolsMpileup.cpp" line="135"/>
            <source>Incorrect variant track object in %1</source>
            <translation>%1 中变异轨道对象不正确</translation>
        </message>
    </context>
    <context>
        <name>U2::LocalWorkflow::CallVariantsWorker</name>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="133"/>
            <source>Empty input slot: %1</source>
            <translation>输入槽为空：%1</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="153"/>
            <source>Input sequences</source>
            <translation>输入序列</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="153"/>
            <source>A nucleotide reference sequence.</source>
            <translation>一条核苷酸参考序列。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="160"/>
            <source>Input assembly</source>
            <translation>输入组装</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="160"/>
            <source>Position sorted alignment file</source>
            <translation>按位置排序的比对文件</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="167"/>
            <source>Output variations</source>
            <translation>输出变异</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="167"/>
            <source>Output tracks with SNPs and short INDELs</source>
            <translation>输出含 SNP 和短 INDEL 的轨道</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="171"/>
            <source>Call Variants with SAMtools</source>
            <translation>使用 SAMtools 检测变异</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="171"/>
            <source>Calls SNPs and INDELS with SAMtools mpileup and bcftools.</source>
            <translation>使用 SAMtools mpileup 和 bcftools 检测 SNP 和 INDEL。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="177"/>
            <source>Output variants file</source>
            <translation>输出变异文件</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="178"/>
            <source>The url to the file with the extracted variations.</source>
            <translation>提取的变异文件的 URL。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="181"/>
            <source>Use reference from</source>
            <translation>参考序列来源</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="182"/>
            <source>&lt;p&gt;Specify "File" to set a single reference sequence for all input NGS assemblies. The reference should be set in the "Reference" parameter.&lt;/p&gt;&lt;p&gt;Specify "Input port" to be able to set different references for difference NGS assemblies. The references should be input via the "Input sequences" port (e.g. use datasets in the "Read Sequence" element).&lt;/p&gt;</source>
            <translation>&lt;p&gt;指定"文件"可为所有输入 NGS 组装设置单一参考序列。参考序列应在"参考序列"参数中设置。&lt;/p&gt;&lt;p&gt;指定"输入端口"可为不同 NGS 组装设置不同参考序列。参考序列应通过"输入序列"端口输入（例如使用"读取序列"元素中的数据集）。&lt;/p&gt;</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="188"/>
            <source>Reference</source>
            <translation>参考序列</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="189"/>
            <source>&lt;p&gt;Specify a file with the reference sequence.&lt;/p&gt;&lt;p&gt;The sequence will be used as reference for all datasets with NGS assemblies.&lt;/p&gt;</source>
            <translation>&lt;p&gt;指定包含参考序列的文件。&lt;/p&gt;&lt;p&gt;该序列将作为所有含 NGS 组装的数据集的参考序列。&lt;/p&gt;</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="193"/>
            <source>Illumina-1.3+ encoding</source>
            <translation>Illumina-1.3+ 编码</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="194"/>
            <source>Assume the quality is in the Illumina 1.3+ encoding (mpileup)(-6).</source>
            <translation>假设质量值采用 Illumina 1.3+ 编码（mpileup）(-6)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="197"/>
            <source>Count anomalous read pairs</source>
            <translation>统计异常读长对</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="198"/>
            <source>Do not skip anomalous read pairs in variant calling(mpileup)(-A).</source>
            <translation>变异检测时不跳过异常读段对(mpileup)(-A)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="201"/>
            <source>Disable BAQ computation</source>
            <translation>禁用 BAQ 计算</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="202"/>
            <source>Disable probabilistic realignment for the computation of base alignment quality (BAQ). BAQ is the Phred-scaled probability of a read base being misaligned. Applying this option greatly helps to reduce false SNPs caused by misalignments. (mpileup)(-B).</source>
            <translation>禁用用于计算碱基比对质量（BAQ）的概率重比对。BAQ 是 Phred 缩放的读段碱基比对错误概率。应用此选项可大幅减少由比对错误导致的假阳性 SNP。(mpileup)(-B)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="207"/>
            <source>Mapping quality downgrading coefficient</source>
            <translation>比对质量降级系数</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="208"/>
            <source>Coefficient for downgrading mapping quality for reads containing excessive mismatches. Given a read with a phred-scaled mapping quality q of being generated from the mapped position, the new mapping quality is about sqrt((INT-q)/INT)*INT. A zero value disables this functionality; if enabled, the recommended value for BWA is 50 (mpileup)(-C).</source>
            <translation>对含过多错配的读段进行比对质量降级的系数。设某读段的 Phred 缩放比对质量为 q，则新比对质量约为 sqrt((INT-q)/INT)*INT。值为零时禁用此功能；若启用，BWA 推荐值为 50 (mpileup)(-C)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="213"/>
            <source>Max number of reads per input BAM</source>
            <translation>每个输入 BAM 的最大读段数</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="214"/>
            <source>At a position, read maximally the number of reads per input BAM (mpileup)(-d).</source>
            <translation>在每个位置，每个输入 BAM 最多读取的读段数 (mpileup)(-d)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="217"/>
            <source>Extended BAQ computation</source>
            <translation>扩展 BAQ 计算</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="218"/>
            <source>Extended BAQ computation. This option helps sensitivity especially for MNPs, but may hurt specificity a little bit (mpileup)(-E).</source>
            <translation>扩展 BAQ 计算。此选项有助于提高灵敏度，尤其针对 MNP，但可能略微降低特异性 (mpileup)(-E)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="222"/>
            <source>BED or position list file</source>
            <translation>BED 或位置列表文件</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="223"/>
            <source>BED or position list file containing a list of regions or sites where pileup or BCF should be generated (mpileup)(-l).</source>
            <translation>包含区域或位点列表的 BED 或位置列表文件，用于指定生成 pileup 或 BCF 的位置 (mpileup)(-l)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="227"/>
            <source>Pileup region</source>
            <translation>Pileup 区域</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="228"/>
            <source>Only generate pileup in region STR (mpileup)(-r).</source>
            <translation>仅在区域 STR 中生成 pileup (mpileup)(-r)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="231"/>
            <source>Minimum mapping quality</source>
            <translation>最低比对质量</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="232"/>
            <source>Minimum mapping quality for an alignment to be used (mpileup)(-q).</source>
            <translation>比对被采用所需的最低比对质量 (mpileup)(-q)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="235"/>
            <source>Minimum base quality</source>
            <translation>最低碱基质量</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="236"/>
            <source>Minimum base quality for a base to be considered (mpileup)(-Q).</source>
            <translation>碱基被纳入考虑所需的最低碱基质量 (mpileup)(-Q)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="239"/>
            <source>Gap extension error</source>
            <translation>空位延伸错误</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="240"/>
            <source>Phred-scaled gap extension sequencing error probability. Reducing INT leads to longer indels (mpileup)(-e).</source>
            <translation>Phred 缩放的空位延伸测序错误概率。降低 INT 会导致更长的插入缺失 (mpileup)(-e)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="243"/>
            <source>Homopolymer errors coefficient</source>
            <translation>均聚物错误系数</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="244"/>
            <source>Coefficient for modeling homopolymer errors. Given an l-long homopolymer run, the sequencing error of an indel of size s is modeled as INT*s/l (mpileup)(-h).</source>
            <translation>建模均聚物错误的系数。对于长度为 l 的均聚物，大小为 s 的插入缺失的测序错误建模为 INT*s/l (mpileup)(-h)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="247"/>
            <source>No INDELs</source>
            <translation>无 INDEL</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="248"/>
            <source>Do not perform INDEL calling (mpileup)(-I).</source>
            <translation>不进行 INDEL 检测 (mpileup)(-I)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="251"/>
            <source>Max INDEL depth</source>
            <translation>最大 INDEL 深度</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="252"/>
            <source>Skip INDEL calling if the average per-sample depth is above INT (mpileup)(-L).</source>
            <translation>若每样本平均深度超过 INT，则跳过 INDEL 检测 (mpileup)(-L)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="255"/>
            <source>Gap open error</source>
            <translation>空位开启错误</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="256"/>
            <source>Phred-scaled gap open sequencing error probability. Reducing INT leads to more indel calls (mpileup)(-o).</source>
            <translation>Phred 缩放的空位开启测序错误概率。降低 INT 会导致更多插入缺失调用 (mpileup)(-o)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="259"/>
            <source>List of platforms for indels</source>
            <translation>插入缺失平台列表</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="260"/>
            <source>Comma dilimited list of platforms (determined by @RG-PL) from which indel candidates are obtained.It is recommended to collect indel candidates from sequencing technologies that have low indel error rate such as ILLUMINA (mpileup)(-P).</source>
            <translation>以逗号分隔的平台列表（由 @RG-PL 确定），用于获取插入缺失候选。建议从插入缺失错误率较低的测序技术（如 ILLUMINA）中收集插入缺失候选 (mpileup)(-P)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="265"/>
            <source>Retain all possible alternate</source>
            <translation>保留所有可能的替代等位</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="266"/>
            <source>Retain all possible alternate alleles at variant sites. By default, the view command discards unlikely alleles (bcf view)(-A).</source>
            <translation>保留变异位点的所有可能替代等位基因。默认情况下，查看命令会丢弃不太可能的等位基因 (bcf view)(-A)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="269"/>
            <source>Indicate PL</source>
            <translation>标记 PL</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="270"/>
            <source>Indicate PL is generated by r921 or before (ordering is different) (bcf view)(-F).</source>
            <translation>标记 PL 由 r921 或更早版本生成（排序不同）(bcf view)(-F)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="273"/>
            <source>No genotype information</source>
            <translation>无基因型信息</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="274"/>
            <source>Suppress all individual genotype information (bcf view)(-G).</source>
            <translation>抑制所有个体基因型信息 (bcf view)(-G)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="277"/>
            <source>A/C/G/T only</source>
            <translation>仅 A/C/G/T</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="278"/>
            <source>Skip sites where the REF field is not A/C/G/T (bcf view)(-N).</source>
            <translation>跳过 REF 字段不是 A/C/G/T 的位点 (bcf view)(-N)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="281"/>
            <source>List of sites</source>
            <translation>位点列表</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="282"/>
            <source>List of sites at which information are outputted (bcf view)(-l).</source>
            <translation>输出信息的位点列表 (bcf view)(-l)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="285"/>
            <source>QCALL likelihood</source>
            <translation>QCALL 似然</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="286"/>
            <source>Output the QCALL likelihood format (bcf view)(-Q).</source>
            <translation>输出 QCALL 似然格式 (bcf view)(-Q)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="289"/>
            <source>List of samples</source>
            <translation>样本列表</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="290"/>
            <source>List of samples to use. The first column in the input gives the sample names and the second gives the ploidy, which can only be 1 or 2. When the 2nd column is absent, the sample ploidy is assumed to be 2. In the output, the ordering of samples will be identical to the one in FILE (bcf view)(-s).</source>
            <translation>要使用的样本列表。输入的第一列为样本名称，第二列为倍性（只能为 1 或 2）。若缺少第二列，则假定样本倍性为 2。输出中样本顺序与 FILE 中一致 (bcf view)(-s)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="296"/>
            <source>Min samples fraction</source>
            <translation>最小样本比例</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="297"/>
            <source>skip loci where the fraction of samples covered by reads is below FLOAT (bcf view)(-d).</source>
            <translation>跳过被读段覆盖的样本比例低于 FLOAT 的位点 (bcf view)(-d)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="300"/>
            <source>Per-sample genotypes</source>
            <translation>各样本基因型</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="301"/>
            <source>Call per-sample genotypes at variant sites (bcf view)(-g).</source>
            <translation>在变异位点调用各样本基因型 (bcf view)(-g)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="304"/>
            <source>INDEL-to-SNP Ratio</source>
            <translation>INDEL/SNP 比值</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="305"/>
            <source>Ratio of INDEL-to-SNP mutation rate (bcf view)(-i).</source>
            <translation>INDEL 与 SNP 突变率比值 (bcf view)(-i)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="308"/>
            <source>Max P(ref|D)</source>
            <translation>最大 P(ref|D)</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="309"/>
            <source>A site is considered to be a variant if P(ref|D)&lt;FLOAT (bcf view)(-p).</source>
            <translation>若 P(ref|D)&lt;FLOAT，则该位点被视为变异 (bcf view)(-p)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="312"/>
            <source>Prior allele frequency spectrum</source>
            <translation>先验等位基因频率谱</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="313"/>
            <source>If STR can be full, cond2, flat or the file consisting of error output from a previous variant calling run (bcf view)(-P).</source>
            <translation>STR 可为 full、cond2、flat 或包含先前变异调用运行误差输出的文件 (bcf view)(-P)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="316"/>
            <source>Mutation rate</source>
            <translation>突变率</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="317"/>
            <source>Scaled mutation rate for variant calling (bcf view)(-t).</source>
            <translation>变异调用的缩放突变率 (bcf view)(-t)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="320"/>
            <source>Pair/trio calling</source>
            <translation>成对/三亲调用</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="321"/>
            <source>Enable pair/trio calling. For trio calling, option -s is usually needed to be applied to configure the trio members and their ordering. In the file supplied to the option -s, the first sample must be the child, the second the father and the third the mother. The valid values of STR are 'pair', 'trioauto', 'trioxd' and 'trioxs', where 'pair' calls differences between two input samples, and 'trioxd' ('trioxs')specifies that the input is from the X chromosome non-PAR regions and the child is a female (male) (bcf view)(-T).</source>
            <translation>启用成对/三亲调用。三亲调用通常需要 -s 选项来配置三亲成员及其顺序。在 -s 选项提供的文件中，第一个样本必须是子代，第二个是父亲，第三个是母亲。STR 的有效值为 'pair'、'trioauto'、'trioxd' 和 'trioxs'，其中 'pair' 调用两个输入样本间的差异，'trioxd'（'trioxs'）指定输入来自 X 染色体非 PAR 区域且子代为女性（男性）(bcf view)(-T)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="328"/>
            <source>N group-1 samples</source>
            <translation>第 1 组样本数</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="329"/>
            <source>Number of group-1 samples. This option is used for dividing the samples into two groups for contrast SNP calling or association test. When this option is in use, the followingVCF INFO will be outputted: PC2, PCHI2 and QCHI2 (bcf view)(-1).</source>
            <translation>第 1 组样本数。此选项用于将样本分为两组以进行对比 SNP 调用或关联检验。使用此选项时，将输出以下 VCF INFO：PC2、PCHI2 和 QCHI2 (bcf view)(-1)。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="334"/>
            <source>N permutations</source>
            <translation>排列数</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="335"/>
            <source>Number of permutations for association test (effective only with -1) (bcf view)(-U).</source>
            <translation>关联检验的重排次数（仅在 -1 时生效）（bcf view）（-U）。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="338"/>
            <source>Max P(chi^2)</source>
            <translation>最大 P(χ²)</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="339"/>
            <source>Only perform permutations for P(chi^2)&lt;FLOAT (N permutations) (bcf view)(-X).</source>
            <translation>仅对 P(χ²)&lt;FLOAT 执行重排（N 次重排）（bcf view）（-X）。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="343"/>
            <source>Minimum RMS quality</source>
            <translation>最小 RMS 质量</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="344"/>
            <source>Minimum RMS mapping quality for SNPs (varFilter) (-Q).</source>
            <translation>SNP 的最小 RMS 映射质量（varFilter）（-Q）。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="346"/>
            <source>Minimum read depth</source>
            <translation>最小测序深度</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="347"/>
            <source>Minimum read depth (varFilter) (-d).</source>
            <translation>最小测序深度（varFilter）（-d）。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="349"/>
            <source>Maximum read depth</source>
            <translation>最大测序深度</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="350"/>
            <source>Maximum read depth (varFilter) (-D).</source>
            <translation>最大测序深度（varFilter）（-D）。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="352"/>
            <source>Alternate bases</source>
            <translation>替代碱基</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="353"/>
            <source>Minimum number of alternate bases (varFilter) (-a).</source>
            <translation>最少替代碱基数（varFilter）（-a）。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="355"/>
            <source>Gap size</source>
            <translation>空位大小</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="356"/>
            <source>SNP within INT bp around a gap to be filtered (varFilter) (-w).</source>
            <translation>空位周围 INT bp 内的 SNP 将被过滤（varFilter）（-w）。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="358"/>
            <source>Window size</source>
            <translation>窗口大小</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="359"/>
            <source>Window size for filtering adjacent gaps (varFilter) (-W).</source>
            <translation>相邻空位过滤的窗口大小（varFilter）（-W）。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="361"/>
            <source>Strand bias</source>
            <translation>链偏好</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="362"/>
            <source>Minimum P-value for strand bias (given PV4) (varFilter) (-1).</source>
            <translation>链偏好的最小 P 值（需 PV4）（varFilter）（-1）。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="364"/>
            <source>BaseQ bias</source>
            <translation>碱基质量偏好</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="365"/>
            <source>Minimum P-value for baseQ bias (varFilter) (-2).</source>
            <translation>碱基质量偏好的最小 P 值（varFilter）（-2）。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="367"/>
            <source>MapQ bias</source>
            <translation>映射质量偏好</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="368"/>
            <source>Minimum P-value for mapQ bias (varFilter) (-3).</source>
            <translation>映射质量偏好的最小 P 值（varFilter）（-3）。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="370"/>
            <source>End distance bias</source>
            <translation>末端距离偏好</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="371"/>
            <source>Minimum P-value for end distance bias (varFilter) (-4).</source>
            <translation>末端距离偏好的最小 P 值（varFilter）（-4）。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="373"/>
            <source>HWE</source>
            <translation>HWE</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="374"/>
            <source>Minimum P-value for HWE (plus F&lt;0) (varFilter) (-e).</source>
            <translation>HWE 的最小 P 值（含 F&lt;0）（varFilter）（-e）。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="376"/>
            <source>Log filtered</source>
            <translation>过滤日志</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="377"/>
            <source>Print filtered variants into the log (varFilter) (-p).</source>
            <translation>将已过滤变异写入日志（varFilter）（-p）。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="649"/>
            <source>Input port</source>
            <translation>输入端口</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="650"/>
            <source>File</source>
            <translation>文件</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="831"/>
            <source>Assembly URL slot is empty. Please, specify the URL slot</source>
            <translation>组装 URL 槽为空。请指定 URL 槽</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="856"/>
            <source>Ref sequence URL slot is empty. Please, specify the URL slot</source>
            <translation>参考序列 URL 端口为空，请指定 URL 端口</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="935"/>
            <source>Not enough references</source>
            <translation>参考序列不足</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="940"/>
            <source>The dataset slot is not binded, only the first reference sequence against all assemblies was processed.</source>
            <translation>数据集插槽未绑定，仅使用第一条参考序列处理了所有组装结果。</translation>
        </message>
        <message>
            <location filename="../src/SamtoolMpileupWorker.cpp" line="943"/>
            <source>Not enough assemblies</source>
            <translation>组装序列不足</translation>
        </message>
    </context>
    <context>
        <name>U2::LocalWorkflow::SamtoolsMpileupTask</name>
        <message>
            <location filename="../src/AssemblySamtoolsMpileup.cpp" line="162"/>
            <source>Samtool mpileup for %1 </source>
            <translation>针对 %1 的 Samtools mpileup </translation>
        </message>
        <message>
            <location filename="../src/AssemblySamtoolsMpileup.cpp" line="168"/>
            <source>No reference sequence URL to do pileup</source>
            <translation>没有参考序列 URL，无法执行 pileup</translation>
        </message>
        <message>
            <location filename="../src/AssemblySamtoolsMpileup.cpp" line="173"/>
            <source>No assembly URL to do pileup</source>
            <translation>没有组装序列 URL，无法执行 pileup</translation>
        </message>
        <message>
            <location filename="../src/AssemblySamtoolsMpileup.cpp" line="179"/>
            <source>There is an assembly with an empty path</source>
            <translation>存在路径为空的组装序列</translation>
        </message>
        <message>
            <location filename="../src/AssemblySamtoolsMpileup.cpp" line="188"/>
            <source>Can not create the folder: </source>
            <translation>无法创建文件夹： </translation>
        </message>
        <message>
            <location filename="../src/AssemblySamtoolsMpileup.cpp" line="243"/>
            <source>Can not run %1 tool</source>
            <translation>无法运行 %1 工具</translation>
        </message>
        <message>
            <location filename="../src/AssemblySamtoolsMpileup.cpp" line="249"/>
            <source>%1 tool exited with code %2</source>
            <translation>%1 工具以代码 %2 退出</translation>
        </message>
        <message>
            <location filename="../src/AssemblySamtoolsMpileup.cpp" line="251"/>
            <source>Tool %1 finished successfully</source>
            <translation>工具 %1 成功完成</translation>
        </message>
    </context>
    <context>
        <name>U2::SamtoolsPlugin</name>
        <message>
            <location filename="../src/SamtoolsPlugin.cpp" line="36"/>
            <source>Samtools plugin</source>
            <translation>Samtools 插件</translation>
        </message>
        <message>
            <location filename="../src/SamtoolsPlugin.cpp" line="36"/>
            <source>Samtools plugin for NGS data analysis</source>
            <translation>用于 NGS 数据分析的 Samtools 插件</translation>
        </message>
    </context>
</TS>
