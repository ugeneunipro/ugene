<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="zh_CN">
    <context>
        <name>EMBLGenbankAbstractDocument</name>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="57"/>
            <source>The file contains features of another remote GenBank file. These features have been skipped.</source>
            <translation>该文件包含其他远程 GenBank 文件的特征。这些特征已被跳过。</translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="58"/>
            <source>The file contains joined annotations with regions, located on different strands. All such joined parts will be stored on the same strand.</source>
            <translation>该文件包含位于不同链上的区域合并注释。所有此类合并部分将存储在同一链上。</translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="59"/>
            <source>Location parsing error.</source>
            <translation>位置解析错误。</translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="60"/>
            <source>The number of valid sequence characters does not match with the declared size in the sequence header.</source>
            <translation>有效序列字符数与序列头部声明的大小不匹配。</translation>
        </message>
    </context>
    <context>
        <name>LocationParser</name>
        <message>
            <location filename="../src/GenbankLocationParser.cpp" line="625"/>
            <source>Ignoring remote entry</source>
            <translation>忽略远程条目</translation>
        </message>
        <message>
            <location filename="../src/GenbankLocationParser.cpp" line="626"/>
            <source>Ignoring different strands in JOIN</source>
            <translation>忽略 JOIN 中不同链</translation>
        </message>
    </context>
    <context>
        <name>QObject</name>
        <message>
            <location filename="../src/BAMUtils.cpp" line="90"/>
            <source>Fail to open "%1" for reading</source>
            <translation>无法打开 "%1" 进行读取</translation>
        </message>
        <message>
            <location filename="../src/BAMUtils.cpp" line="94"/>
            <source>Fail to read the header from the file, probably, not an assembly format: "%1"</source>
            <translation>无法从文件读取头部，可能不是组装格式："%1"</translation>
        </message>
        <message>
            <location filename="../src/BAMUtils.cpp" line="98"/>
            <source>Fail to write the header to the file: "%1"</source>
            <translation>无法将头部写入文件："%1"</translation>
        </message>
        <message>
            <location filename="../src/BAMUtils.cpp" line="102"/>
            <source>Truncated file: "%1"</source>
            <translation>文件被截断："%1"</translation>
        </message>
        <message>
            <location filename="../src/BAMUtils.cpp" line="707"/>
            <source>Can't open file with given url: %1.</source>
            <translation>无法通过指定 URL 打开文件：%1</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteBlobInputStream.cpp" line="96"/>
            <source>Can not read data. The database is closed or the data were changed.</source>
            <translation>无法读取数据。数据库已关闭或数据已被更改。</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteBlobOutputStream.cpp" line="49"/>
            <source>Can not write data. The database is closed or the data were changed.</source>
            <translation>无法写入数据。数据库已关闭或数据已被更改。</translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="270"/>
            <location filename="../src/FastaFormat.cpp" line="305"/>
            <location filename="../src/FastqFormat.cpp" line="416"/>
            <source>Document sequences were merged</source>
            <translation>文档序列已合并</translation>
        </message>
        <message>
            <location filename="../src/PDWFormat.cpp" line="165"/>
            <location filename="../src/StockholmFormat.cpp" line="535"/>
            <source>The document is not created by UGENE</source>
            <translation>该文档不是由 UGENE 创建的</translation>
        </message>
    </context>
    <context>
        <name>U2::ABIFormat</name>
        <message>
            <location filename="../src/ABIFormat.cpp" line="48"/>
            <source>ABIF</source>
            <translation>ABIF</translation>
        </message>
        <message>
            <location filename="../src/ABIFormat.cpp" line="49"/>
            <source>A chromatogram file format</source>
            <translation>色谱图文件格式</translation>
        </message>
        <message>
            <location filename="../src/ABIFormat.cpp" line="90"/>
            <source>Not a valid ABIF file: %1</source>
            <translation>无效的 ABIF 文件：%1</translation>
        </message>
        <message>
            <location filename="../src/ABIFormat.cpp" line="117"/>
            <source>Failed to load sequence from ABI file %1</source>
            <translation>无法从 ABI 文件 %1 加载序列</translation>
        </message>
        <message>
            <location filename="../src/ABIFormat.cpp" line="449"/>
            <source>Undefined sequence alphabet</source>
            <translation>未定义的序列字母表</translation>
        </message>
    </context>
    <context>
        <name>U2::ACEFormat</name>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="52"/>
            <source>ACE</source>
            <translation>ACE</translation>
        </message>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="215"/>
            <source>Line is too long</source>
            <translation>行过长</translation>
        </message>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="214"/>
            <source>Unexpected end of file</source>
            <translation>文件意外结束</translation>
        </message>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="225"/>
            <location filename="../src/ace/AceFormat.cpp" line="266"/>
            <source>There is no AF note</source>
            <translation>没有 AF 注释</translation>
        </message>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="53"/>
            <source>ACE is a format used for storing information about genomic confgurations</source>
            <translation>ACE 是用于存储基因组配置信息的格式</translation>
        </message>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="231"/>
            <source>No consensus</source>
            <translation>无一致序列</translation>
        </message>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="243"/>
            <source>BQ keyword hasn't been found</source>
            <translation>未找到 BQ 关键字</translation>
        </message>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="246"/>
            <source>Bad consensus data</source>
            <translation>一致序列数据无效</translation>
        </message>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="273"/>
            <location filename="../src/ace/AceFormat.cpp" line="278"/>
            <source>Bad AF note</source>
            <translation>AF 注释无效</translation>
        </message>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="306"/>
            <source>There is no read note</source>
            <translation>没有读取注释</translation>
        </message>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="314"/>
            <source>No sequence</source>
            <translation>无序列</translation>
        </message>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="326"/>
            <source>QA keyword hasn't been found</source>
            <translation>未找到 QA 关键字</translation>
        </message>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="332"/>
            <location filename="../src/ace/AceFormat.cpp" line="335"/>
            <source>QA error no clear range</source>
            <translation>QA 错误：无明确范围</translation>
        </message>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="339"/>
            <source>QA error bad range</source>
            <translation>QA 错误：范围无效</translation>
        </message>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="344"/>
            <source>Bad sequence data</source>
            <translation>序列数据无效</translation>
        </message>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="406"/>
            <source>Alphabet unknown</source>
            <translation>字母表未知</translation>
        </message>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="416"/>
            <source>Invalid source file</source>
            <translation>源文件无效</translation>
        </message>
        <message>
            <location filename="../src/ace/AceFormat.cpp" line="437"/>
            <source>File doesn't contain any msa objects</source>
            <translation>文件不包含任何 MSA 对象</translation>
        </message>
    </context>
    <context>
        <name>U2::ASNFormat</name>
        <message>
            <location filename="../src/ASNFormat.cpp" line="113"/>
            <source>MMDB</source>
            <translation>MMDB</translation>
        </message>
        <message>
            <location filename="../src/ASNFormat.h" line="148"/>
            <source>read error occurred</source>
            <translation>发生读取错误</translation>
        </message>
        <message>
            <location filename="../src/ASNFormat.h" line="160"/>
            <source>biostruct3d obj loading error: %1</source>
            <translation>biostruct3d obj 加载错误：%1</translation>
        </message>
        <message>
            <location filename="../src/ASNFormat.cpp" line="114"/>
            <source>ASN is a format used my the Molecular Modeling Database (MMDB)</source>
            <translation>ASN 是分子建模数据库（MMDB）使用的格式</translation>
        </message>
        <message>
            <location filename="../src/ASNFormat.cpp" line="210"/>
            <source>No "name" node found, possibly, the file is corrupted</source>
            <translation>未找到 "name" 节点，文件可能已损坏</translation>
        </message>
        <message>
            <location filename="../src/ASNFormat.cpp" line="261"/>
            <location filename="../src/ASNFormat.cpp" line="659"/>
            <source>Unknown error occurred</source>
            <translation>发生未知错误</translation>
        </message>
        <message>
            <location filename="../src/ASNFormat.cpp" line="645"/>
            <source>no root element</source>
            <translation>没有根元素</translation>
        </message>
        <message>
            <location filename="../src/ASNFormat.cpp" line="651"/>
            <source>states stack is not empty</source>
            <translation>状态堆栈不为空</translation>
        </message>
        <message>
            <location filename="../src/ASNFormat.cpp" line="674"/>
            <source>First line is too long</source>
            <translation>第一行过长</translation>
        </message>
        <message>
            <location filename="../src/ASNFormat.cpp" line="135"/>
            <source>Standard residue dictionary not found</source>
            <translation>未找到标准残基词典</translation>
        </message>
    </context>
    <context>
        <name>U2::AbstractVariationFormat</name>
        <message>
            <location filename="../src/AbstractVariationFormat.cpp" line="61"/>
            <source>SNP formats are used to store single-nucleotide polymorphism data</source>
            <translation>SNP 格式用于存储单核苷酸多态性数据</translation>
        </message>
        <message>
            <location filename="../src/AbstractVariationFormat.cpp" line="118"/>
            <source>Line %1: There are too few columns in this line. The line was skipped.</source>
            <translation>第 %1 行：该行列数过少，已跳过该行。</translation>
        </message>
    </context>
    <context>
        <name>U2::AceImporter</name>
        <message>
            <location filename="../src/ace/AceImporter.cpp" line="149"/>
            <source>ACE file importer</source>
            <translation>ACE 文件导入器</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImporter.cpp" line="153"/>
            <source>ACE files importer is used to convert conventional ACE files into UGENE database format.Having ACE file converted into UGENE DB format you get an fast and efficient interface to your data with an option to change the content</source>
            <translation>ACE 文件导入器用于将常规 ACE 文件转换为 UGENE 数据库格式。将 ACE 文件转换为 UGENE DB 格式后，可获得快速高效的数据接口，并可更改内容</translation>
        </message>
    </context>
    <context>
        <name>U2::AceImporterTask</name>
        <message>
            <location filename="../src/ace/AceImporter.cpp" line="53"/>
            <source>ACE file import: %1</source>
            <translation>ACE 文件导入：%1</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImporter.cpp" line="136"/>
            <source>Failed to get load task for : %1</source>
            <translation>获取加载任务失败：%1</translation>
        </message>
    </context>
    <context>
        <name>U2::AprFormat</name>
        <message>
            <location filename="../src/apr/AprFormat.cpp" line="61"/>
            <source>Unexpected end of file</source>
            <translation>文件意外结束</translation>
        </message>
        <message>
            <location filename="../src/apr/AprFormat.cpp" line="71"/>
            <source>There is no sequences in alignment</source>
            <translation>比对中没有序列</translation>
        </message>
        <message>
            <location filename="../src/apr/AprFormat.cpp" line="98"/>
            <source>Attempt to find any number in the string failed</source>
            <translation>在字符串中查找数字失败</translation>
        </message>
        <message>
            <location filename="../src/apr/AprFormat.cpp" line="150"/>
            <source>Vector NTI/AlignX</source>
            <translation>Vector NTI/AlignX</translation>
        </message>
        <message>
            <location filename="../src/apr/AprFormat.cpp" line="151"/>
            <source>Vector NTI/AlignX is a Vector NTI format for multiple alignment</source>
            <translation>Vector NTI/AlignX 是 Vector NTI 的多序列比对格式</translation>
        </message>
        <message>
            <location filename="../src/apr/AprFormat.cpp" line="172"/>
            <source>Open in read-only mode</source>
            <translation>以只读模式打开</translation>
        </message>
        <message>
            <location filename="../src/apr/AprFormat.cpp" line="182"/>
            <source>File doesn't contain any msa objects</source>
            <translation>文件不包含任何多序列比对对象</translation>
        </message>
        <message>
            <location filename="../src/apr/AprFormat.cpp" line="206"/>
            <source>Illegal header line</source>
            <translation>非法标题行</translation>
        </message>
        <message>
            <location filename="../src/apr/AprFormat.cpp" line="221"/>
            <source>Sequences not found</source>
            <translation>未找到序列</translation>
        </message>
        <message>
            <location filename="../src/apr/AprFormat.cpp" line="227"/>
            <source>Alphabet is unknown</source>
            <translation>未知字母表</translation>
        </message>
    </context>
    <context>
        <name>U2::AprImporter</name>
        <message>
            <location filename="../src/apr/AprImporter.cpp" line="116"/>
            <source>Vector NTI/AlignX file importer</source>
            <translation>Vector NTI/AlignX 文件导入器</translation>
        </message>
        <message>
            <location filename="../src/apr/AprImporter.cpp" line="120"/>
            <source>Vector NTI/AlignX files importer is used to convert conventional APR files to a multiple sequence alignment formats</source>
            <translation>Vector NTI/AlignX 文件导入器用于将常规 APR 文件转换为多序列比对格式</translation>
        </message>
        <message>
            <location filename="../src/apr/AprImporter.cpp" line="135"/>
            <source>Convert to another format:</source>
            <translation>转换为其他格式：</translation>
        </message>
    </context>
    <context>
        <name>U2::AprImporterTask</name>
        <message>
            <location filename="../src/apr/AprImporter.cpp" line="54"/>
            <source>APR file import: %1</source>
            <translation>APR 文件导入：%1</translation>
        </message>
    </context>
    <context>
        <name>U2::BAMUtils</name>
        <message>
            <location filename="../src/BAMUtils.cpp" line="170"/>
            <source>Wrong line in a SAM file: "%1". Skipped</source>
            <translation>SAM 文件中的错误行："%1"，已跳过</translation>
        </message>
        <message>
            <location filename="../src/BAMUtils.cpp" line="177"/>
            <source>Wrong left base position format: "%1". Line has been skipped.</source>
            <translation>左侧碱基位置格式错误："%1"，该行已跳过。</translation>
        </message>
        <message>
            <location filename="../src/BAMUtils.cpp" line="240"/>
            <source>There is no header in the SAM file "%1". The header information will be generated automatically.</source>
            <translation>SAM 文件 "%1" 中没有标题，标题信息将自动生成。</translation>
        </message>
        <message>
            <location filename="../src/BAMUtils.cpp" line="244"/>
            <source>No reference data in the file: %1</source>
            <translation>文件 %1 中没有参考数据</translation>
        </message>
        <message>
            <location filename="../src/BAMUtils.cpp" line="378"/>
            <source>Sorting "%1" and saving the result to "%2"</source>
            <translation>正在排序 "%1"，结果将保存至 "%2"</translation>
        </message>
        <message>
            <location filename="../src/BAMUtils.cpp" line="382"/>
            <source>Cannot sort "%1", abort</source>
            <translation>无法排序 "%1"，已中止</translation>
        </message>
        <message>
            <location filename="../src/BAMUtils.cpp" line="388"/>
            <source>Merging BAM files: "%1". Resulting merged file is: "%2"</source>
            <translation>正在合并 BAM 文件："%1"，合并结果文件为："%2"</translation>
        </message>
        <message>
            <location filename="../src/BAMUtils.cpp" line="401"/>
            <source>Failed to merge BAM files: %1 into %2</source>
            <translation>合并 BAM 文件失败：将 %1 合并至 %2</translation>
        </message>
        <message>
            <location filename="../src/BAMUtils.cpp" line="437"/>
            <source>Build index for bam file: "%1"</source>
            <translation>为 BAM 文件 "%1" 构建索引</translation>
        </message>
        <message>
            <location filename="../src/BAMUtils.cpp" line="439"/>
            <source>Can't build the index: %1</source>
            <translation>无法构建索引：%1</translation>
        </message>
        <message>
            <source>Current index urls string: "%1"</source>
            <translation>当前索引 URL 字符串：“%1”</translation>
        </message>
        <message>
            <source>Expected index urls string: "%1"</source>
            <translation>期望的索引 URL 字符串：“%1”</translation>
        </message>
    </context>
    <context>
        <name>U2::BedFormat</name>
        <message>
            <location filename="../src/BedFormat.cpp" line="100"/>
            <source>The BED (Browser Extensible Data) format was developed by UCSC for displaying transcript structures in the genome browser.</source>
            <translation>BED（Browser Extensible Data）格式由 UCSC 开发，用于在基因组浏览器中显示转录本结构。</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="136"/>
            <source>File "%1" contains too many annotation tables to be displayed. However, you can process these data using pipelines built with Workflow Designer.</source>
            <translation>文件 "%1" 包含过多注释表，无法全部显示。但可使用工作流设计器构建的管道处理这些数据。</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="864"/>
            <source>BED parsing error: incorrect format of the 'track' header line!</source>
            <translation>BED 解析错误：'track' 标头行格式不正确！</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="656"/>
            <source>BED parsing error: unexpected number of fields in the first annotations line!</source>
            <translation>BED 解析错误：首条注释行字段数异常！</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="99"/>
            <source>BED</source>
            <translation>BED</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="697"/>
            <source>The file does not contain valid annotations!</source>
            <translation>文件不包含有效注释！</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="933"/>
            <source>BED parsing error: incorrect number of fields at line %1!</source>
            <translation>BED 解析错误：第 %1 行字段数不正确！</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="937"/>
            <source>BED parsing error: a field at line %1 is empty!</source>
            <translation>BED 解析错误：第 %1 行存在空字段！</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="941"/>
            <source>BED parsing error: incorrect coordinates at line %1!</source>
            <translation>BED 解析错误：第 %1 行坐标不正确！</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="945"/>
            <source>BED parsing error: incorrect score value '%1' at line %2!</source>
            <translation>BED 解析错误：第 %2 行得分值 '%1' 不正确！</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="952"/>
            <source>BED parsing error: incorrect strand value '%1' at line %2!</source>
            <translation>BED 解析错误：第 %2 行链值 '%1' 不正确！</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="959"/>
            <source>BED parsing error: incorrect thick coordinates at line %1!</source>
            <translation>BED 解析错误：第 %1 行 thick 坐标不正确！</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="963"/>
            <source>BED parsing error: incorrect itemRgb value '%1' at line %2!</source>
            <translation>BED 解析错误：第 %2 行 itemRgb 值 '%1' 不正确！</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="970"/>
            <source>BED parsing error: incorrect value of the block parameters at line %1!</source>
            <translation>BED 解析错误：第 %1 行 block 参数值不正确！</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="403"/>
            <source>Starting BED saving: '%1'</source>
            <translation>开始保存 BED：'%1'</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="428"/>
            <source>Can not detect chromosome name. 'Chr' name will be used.</source>
            <translation>无法识别染色体名称，将使用 'Chr'。</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="444"/>
            <source>You are trying to save joined annotation to BED format! The joining will be lost</source>
            <translation>正在将合并注释保存为 BED 格式！合并信息将丢失</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="507"/>
            <source>BED saving error: incorrect thick coordinates in the first annotation!</source>
            <translation>BED 保存错误：首条注释的 thick 坐标不正确！</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="521"/>
            <source>BED saving error: incorrect block fields in the first annotation!</source>
            <translation>BED 保存错误：首条注释的 block 字段不正确！</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="529"/>
            <source>BED saving: detected %1 fields per line for file '%2'</source>
            <translation>BED 保存：文件 '%2' 检测到每行 %1 个字段</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="538"/>
            <source>BED saving error: an annotation is expected to have '%1' qualifier, but it is absent! Skipping the annotation.</source>
            <translation>BED 保存错误：注释应包含 '%1' 限定符，但缺失！跳过该注释。</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="592"/>
            <source>BED saving error: an annotation is expected to have the block qualifiers! Skipping the annotation.</source>
            <translation>BED 保存错误：注释应包含 block 限定符！跳过该注释。</translation>
        </message>
        <message>
            <location filename="../src/BedFormat.cpp" line="614"/>
            <source>Finished BED saving: '%1'</source>
            <translation>BED 保存完成：'%1'</translation>
        </message>
    </context>
    <context>
        <name>U2::BgzipTask</name>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="52"/>
            <source>Bgzip Compression task</source>
            <translation>Bgzip 压缩任务</translation>
        </message>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="58"/>
            <source>Start bgzip compression '%1'</source>
            <translation>开始 Bgzip 压缩 '%1'</translation>
        </message>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="69"/>
            <source>Can not open input file '%1'</source>
            <translation>无法打开输入文件 '%1'</translation>
        </message>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="78"/>
            <source>Can not open output file '%2'</source>
            <translation>无法打开输出文件 '%2'</translation>
        </message>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="93"/>
            <source>Error reading file</source>
            <translation>文件读取错误</translation>
        </message>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="98"/>
            <source>Error writing to file</source>
            <translation>文件写入错误</translation>
        </message>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="105"/>
            <source>Bgzip compression finished</source>
            <translation>Bgzip 压缩完成</translation>
        </message>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="110"/>
            <source>Bgzip compression task was finished with an error: %1</source>
            <translation>Bgzip 压缩任务因错误终止：%1</translation>
        </message>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="112"/>
            <source>Bgzip compression task was finished. A new bgzf file is: &lt;a href="%1"&gt;%2&lt;/a&gt;</source>
            <translation>Bgzip 压缩任务完成。新的 bgzf 文件为：&lt;a href="%1"&gt;%2&lt;/a&gt;</translation>
        </message>
    </context>
    <context>
        <name>U2::CalculateSequencesNumberTask</name>
        <message>
            <location filename="../src/tasks/CalculateSequencesNumberTask.cpp" line="29"/>
            <source>Calculate sequences number</source>
            <translation>计算序列数量</translation>
        </message>
    </context>
    <context>
        <name>U2::CloneAssemblyWithReferenceToDbiTask</name>
        <message>
            <location filename="../src/ace/CloneAssemblyWithReferenceToDbiTask.cpp" line="43"/>
            <source>Clone assembly object to the destination database</source>
            <translation>将组装对象克隆到目标数据库</translation>
        </message>
    </context>
    <context>
        <name>U2::ClustalWAlnFormat</name>
        <message>
            <location filename="../src/ClustalWAlnFormat.cpp" line="71"/>
            <source>Clustalw is a format for storing multiple sequence alignments</source>
            <translation>ClustalW 是一种用于存储多序列比对的格式</translation>
        </message>
        <message>
            <location filename="../src/ClustalWAlnFormat.cpp" line="99"/>
            <source>Illegal header line</source>
            <translation>非法标头行</translation>
        </message>
        <message>
            <location filename="../src/ClustalWAlnFormat.cpp" line="123"/>
            <source>Error parsing file</source>
            <translation>文件解析错误</translation>
        </message>
        <message>
            <location filename="../src/ClustalWAlnFormat.cpp" line="134"/>
            <source>Invalid alignment format</source>
            <translation>无效的比对格式</translation>
        </message>
        <message>
            <location filename="../src/ClustalWAlnFormat.cpp" line="172"/>
            <source>Incorrect number of sequences in block</source>
            <translation>block 中序列数量不正确</translation>
        </message>
        <message>
            <location filename="../src/ClustalWAlnFormat.cpp" line="178"/>
            <source>Sequence names are not matched: '%1' vs '%2', row index: %3</source>
            <translation>序列名称不匹配：'%1' 与 '%2'，行索引：%3</translation>
        </message>
        <message>
            <location filename="../src/ClustalWAlnFormat.cpp" line="308"/>
            <source>No data to write</source>
            <translation>无数据可写入</translation>
        </message>
        <message>
            <location filename="../src/ClustalWAlnFormat.cpp" line="308"/>
            <source>Too many objects: %1</source>
            <translation>对象过多：%1</translation>
        </message>
        <message>
            <location filename="../src/ClustalWAlnFormat.cpp" line="311"/>
            <source>Not a multiple alignment object</source>
            <translation>不是多序列比对对象</translation>
        </message>
        <message>
            <location filename="../src/ClustalWAlnFormat.cpp" line="201"/>
            <source>Alphabet is unknown</source>
            <translation>字母表未知</translation>
        </message>
        <message>
            <location filename="../src/ClustalWAlnFormat.cpp" line="70"/>
            <source>CLUSTALW</source>
            <translation>CLUSTALW</translation>
        </message>
    </context>
    <context>
        <name>U2::ConvertAceToSqliteTask</name>
        <message>
            <location filename="../src/ace/ConvertAceToSqliteTask.cpp" line="47"/>
            <source>Convert ACE to UGENE database (%1)</source>
            <translation>将 ACE 转换为 UGENE 数据库（%1）</translation>
        </message>
        <message>
            <location filename="../src/ace/ConvertAceToSqliteTask.cpp" line="58"/>
            <source>Converting assembly from %1 to %2 started</source>
            <translation>开始将 %1 的组装转换为 %2</translation>
        </message>
        <message>
            <location filename="../src/ace/ConvertAceToSqliteTask.cpp" line="70"/>
            <source>Can't open file '%1'</source>
            <translation>无法打开文件 '%1'</translation>
        </message>
        <message>
            <location filename="../src/ace/ConvertAceToSqliteTask.cpp" line="88"/>
            <source>Importing</source>
            <translation>导入中</translation>
        </message>
        <message>
            <location filename="../src/ace/ConvertAceToSqliteTask.cpp" line="142"/>
            <source>There is no assemblies in input file</source>
            <translation>输入文件中没有组装</translation>
        </message>
        <message>
            <location filename="../src/ace/ConvertAceToSqliteTask.cpp" line="156"/>
            <location filename="../src/ace/ConvertAceToSqliteTask.cpp" line="199"/>
            <source>Invalid source file</source>
            <translation>无效的源文件</translation>
        </message>
        <message>
            <location filename="../src/ace/ConvertAceToSqliteTask.cpp" line="220"/>
            <source>Packing reads for assembly '%1' (%2 of %3)</source>
            <translation>正在为组装 '%1' 打包 reads（%2/%3）</translation>
        </message>
        <message>
            <location filename="../src/ace/ConvertAceToSqliteTask.cpp" line="275"/>
            <source>Warning: incorrect maxProw == %1, probably packing was not done! Attribute was not set</source>
            <translation>警告：maxProw 值不正确 == %1，可能未执行打包操作！该属性未被设置</translation>
        </message>
    </context>
    <context>
        <name>U2::ConvertAssemblyToSamTask</name>
        <message>
            <location filename="../src/tasks/ConvertAssemblyToSamTask.cpp" line="89"/>
            <source>Given file is not valid UGENE database file</source>
            <translation>给定文件不是有效的 UGENE 数据库文件</translation>
        </message>
    </context>
    <context>
        <name>U2::ConvertSnpeffVariationsToAnnotationsTask</name>
        <message>
            <location filename="../src/tasks/ConvertSnpeffVariationsToAnnotationsTask.cpp" line="50"/>
            <source>Convert SnpEff variations to annotations task</source>
            <translation>将 SnpEff 变异转换为注释任务</translation>
        </message>
    </context>
    <context>
        <name>U2::DNAQualityIOUtils</name>
        <message>
            <location filename="../src/DNAQualityIOUtils.cpp" line="61"/>
            <source>No IO adapter found for URL: %1</source>
            <translation>未找到 URL %1 的 IO 适配器</translation>
        </message>
    </context>
    <context>
        <name>U2::Database</name>
        <message>
            <location filename="../src/Database.cpp" line="46"/>
            <source>Not a valid S3-database file: %1</source>
            <translation>不是有效的 S3 数据库文件：%1</translation>
        </message>
        <message>
            <location filename="../src/Database.cpp" line="56"/>
            <source>File already exists: %1</source>
            <translation>文件已存在：%1</translation>
        </message>
    </context>
    <context>
        <name>U2::DefaultConvertFileTask</name>
        <message>
            <location filename="../src/tasks/ConvertFileTask.cpp" line="125"/>
            <source>The formats are not compatible: %1 and %2</source>
            <translation>格式不兼容：%1 和 %2</translation>
        </message>
    </context>
    <context>
        <name>U2::DifferentialFormat</name>
        <message>
            <location filename="../src/DifferentialFormat.cpp" line="44"/>
            <source>Differential</source>
            <translation>差异</translation>
        </message>
        <message>
            <location filename="../src/DifferentialFormat.cpp" line="46"/>
            <source>Differential format is a text-based format for representing Cuffdiff differential output files: expression, splicing, promoters and cds.</source>
            <translation>差异格式是一种基于文本的格式，用于表示 Cuffdiff 差异输出文件：表达、剪接、启动子和 CDS。</translation>
        </message>
        <message>
            <location filename="../src/DifferentialFormat.cpp" line="103"/>
            <source>Can not parse locus string: %1</source>
            <translation>无法解析位点字符串：%1</translation>
        </message>
        <message>
            <location filename="../src/DifferentialFormat.cpp" line="200"/>
            <source>Annotation has not regions</source>
            <translation>注释无区域</translation>
        </message>
        <message>
            <location filename="../src/DifferentialFormat.cpp" line="204"/>
            <source>Annotation has more than one region</source>
            <translation>注释包含多个区域</translation>
        </message>
        <message>
            <location filename="../src/DifferentialFormat.cpp" line="224"/>
            <source>Required value is missed: %1</source>
            <translation>缺少必需值：%1</translation>
        </message>
        <message>
            <location filename="../src/DifferentialFormat.cpp" line="238"/>
            <source>Annotation object not found</source>
            <translation>未找到注释对象</translation>
        </message>
        <message>
            <location filename="../src/DifferentialFormat.cpp" line="261"/>
            <source>Required column is missed: %1</source>
            <translation>缺少必需列：%1</translation>
        </message>
    </context>
    <context>
        <name>U2::Document</name>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="264"/>
            <location filename="../src/FastaFormat.cpp" line="277"/>
            <location filename="../src/FastqFormat.cpp" line="402"/>
            <location filename="../src/PDWFormat.cpp" line="152"/>
            <source>Document is empty.</source>
            <translation>文档为空。</translation>
        </message>
    </context>
    <context>
        <name>U2::DocumentFormatUtils</name>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="156"/>
            <source>First line is not an ace header</source>
            <translation>第一行不是 ACE 文件头</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="173"/>
            <source>There are not enough assemblies</source>
            <translation>组装数量不足</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="193"/>
            <source>Expected %1 reads, but only %2 AF tags found</source>
            <translation>预期 %1 个 reads，但只找到 %2 个 AF 标签</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="232"/>
            <location filename="../src/ace/AceImportUtils.cpp" line="482"/>
            <source>Unexpected end of file</source>
            <translation>意外到达文件末尾</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="236"/>
            <source>Line is too long</source>
            <translation>行过长</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="245"/>
            <source>No contig count tag in the header line</source>
            <translation>文件头行中没有 contig 计数标签</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="257"/>
            <source>Not enough parameters in current line</source>
            <translation>当前行参数不足</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="268"/>
            <source>Parameter is not a digit</source>
            <translation>参数不是数字</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="276"/>
            <source>There is no note about reads count</source>
            <translation>没有关于 reads 数量的注释</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="291"/>
            <source>No consensus</source>
            <translation>无一致序列</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="301"/>
            <source>BQ keyword hasn't been found</source>
            <translation>未找到 BQ 关键字</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="304"/>
            <source>Unexpected symbols in consensus data</source>
            <translation>一致序列数据中存在意外符号</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="315"/>
            <source>Can't find a sequence name in current line</source>
            <translation>当前行中找不到序列名称</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="325"/>
            <source>An empty sequence name</source>
            <translation>空的序列名称</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="395"/>
            <source>Not all reads were found</source>
            <translation>未找到所有 reads</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="404"/>
            <location filename="../src/ace/AceImportUtils.cpp" line="408"/>
            <location filename="../src/ace/AceImportUtils.cpp" line="440"/>
            <location filename="../src/ace/AceImportUtils.cpp" line="452"/>
            <source>Bad AF note</source>
            <translation>AF 注释无效</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="478"/>
            <source>There is no read note</source>
            <translation>没有 read 注释</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="491"/>
            <source>Invalid RD part</source>
            <translation>RD 部分无效</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="503"/>
            <source>QA keyword hasn't been found</source>
            <translation>未找到 QA 关键字</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="512"/>
            <source>QA error bad range</source>
            <translation>QA 错误：范围无效</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="515"/>
            <source>Unexpected symbols in sequence data</source>
            <translation>序列数据中存在意外符号</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="495"/>
            <source>A name is not match with AF names</source>
            <translation>名称与 AF 名称不匹配</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="521"/>
            <source>Can't find clear range start in current line</source>
            <translation>当前行中未找到有效范围起始位置</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="522"/>
            <source>Clear range start is invalid</source>
            <translation>有效范围起始位置无效</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="529"/>
            <source>Can't find clear range end in current line</source>
            <translation>当前行中未找到有效范围终止位置</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="530"/>
            <source>Clear range end is invalid</source>
            <translation>有效范围终止位置无效</translation>
        </message>
        <message>
            <location filename="../src/ace/AceImportUtils.cpp" line="554"/>
            <source>There is no next element</source>
            <translation>没有下一个元素</translation>
        </message>
        <message>
            <location filename="../src/tasks/ConvertFileTask.cpp" line="56"/>
            <source>Conversion file from %1 to %2</source>
            <translation>将文件从 %1 转换为 %2</translation>
        </message>
        <message>
            <location filename="../src/tasks/MergeBamTask.cpp" line="45"/>
            <source>Merge BAM files with SAMTools merge</source>
            <translation>使用 SAMTools merge 合并 BAM 文件</translation>
        </message>
    </context>
    <context>
        <name>U2::EMBLGenbankAbstractDocument</name>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="574"/>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="380"/>
            <source>Annotation name is empty</source>
            <translation>注释名称为空</translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="585"/>
            <source>Error parsing location</source>
            <translation>解析位置时出错</translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="681"/>
            <source>Error parsing sequence: unexpected empty line</source>
            <translation>解析序列时出错：意外的空行</translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="613"/>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="423"/>
            <source>Unexpected line format</source>
            <translation>意外的行格式</translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="126"/>
            <source>File "%1" contains too many sequences to be displayed. However, you can process these data using instruments from the menu &lt;i&gt;Tools -&gt; NGS data analysis&lt;/i&gt; or pipelines built with Workflow Designer.</source>
            <translation>文件 "%1" 包含的序列过多，无法显示。不过，您可以使用菜单 &lt;i&gt;工具 -&gt; NGS 数据分析&lt;/i&gt; 中的工具，或使用工作流设计器构建的流程来处理这些数据。</translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="143"/>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="313"/>
            <source>Reading entry header</source>
            <translation>读取条目头部</translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="221"/>
            <source>Merge error: found annotations without sequence</source>
            <translation>合并错误：发现没有序列的注释</translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="469"/>
            <source>The file contains an incorrect data that describes a qualifier value. </source>
            <translation>文件包含描述限定符值的错误数据。 </translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="470"/>
            <source>The value cannot contain a single quote character. The qualifier is '%1'</source>
            <translation>值不能包含单引号字符。限定符为 '%1'</translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="671"/>
            <source>Reading sequence %1</source>
            <translation>正在读取序列 %1</translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="696"/>
            <source>Sequence is truncated</source>
            <translation>序列已被截断</translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="702"/>
            <source>Reading annotations %1</source>
            <translation>正在读取注释 %1</translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="712"/>
            <source>Invalid format of feature table</source>
            <translation>特征表格式无效</translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="809"/>
            <source>Line is too long.</source>
            <translation>行过长。</translation>
        </message>
        <message>
            <location filename="../src/EMBLGenbankAbstractDocument.cpp" line="811"/>
            <source>IO error.</source>
            <translation>IO 错误。</translation>
        </message>
        <message>
            <location filename="../src/EMBLPlainTextFormat.cpp" line="228"/>
            <location filename="../src/GenbankPlainTextFormat.cpp" line="265"/>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="229"/>
            <source>Record is truncated.</source>
            <translation>记录已被截断。</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="387"/>
            <source>Annotation start position is empty</source>
            <translation>注释起始位置为空</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="392"/>
            <source>Annotation end position is empty</source>
            <translation>注释终止位置为空</translation>
        </message>
    </context>
    <context>
        <name>U2::EMBLPlainTextFormat</name>
        <message>
            <location filename="../src/EMBLPlainTextFormat.cpp" line="43"/>
            <source>EMBL</source>
            <translation>EMBL</translation>
        </message>
        <message>
            <location filename="../src/EMBLPlainTextFormat.cpp" line="47"/>
            <source>EMBL Flat File Format is a rich format for storing sequences and associated annotations</source>
            <translation>EMBL 平面文件格式是一种用于存储序列及相关注释的信息丰富格式</translation>
        </message>
        <message>
            <location filename="../src/EMBLPlainTextFormat.cpp" line="84"/>
            <source>ID is not the first line</source>
            <translation>ID 不在第一行</translation>
        </message>
        <message>
            <location filename="../src/EMBLPlainTextFormat.cpp" line="91"/>
            <source>Error parsing ID line</source>
            <translation>解析 ID 行时出错</translation>
        </message>
    </context>
    <context>
        <name>U2::ExportAlignmentTask</name>
        <message>
            <location filename="../src/tasks/ExportTasks.cpp" line="48"/>
            <source>Export alignment to %1</source>
            <translation>将比对导出到 %1</translation>
        </message>
        <message>
            <location filename="../src/tasks/ExportTasks.cpp" line="52"/>
            <source>Nothing to export: multiple alignment is empty</source>
            <translation>没有可导出的内容：多序列比对为空</translation>
        </message>
    </context>
    <context>
        <name>U2::ExportDNAChromatogramTask</name>
        <message>
            <location filename="../src/tasks/ExportTasks.cpp" line="200"/>
            <source>Export chromatogram to SCF</source>
            <translation>将色谱图导出到 SCF</translation>
        </message>
    </context>
    <context>
        <name>U2::ExportMSA2MSATask</name>
        <message>
            <location filename="../src/tasks/ExportTasks.cpp" line="133"/>
            <source>Export alignment as alignment to %1</source>
            <translation>将比对以比对格式导出到 %1</translation>
        </message>
        <message>
            <location filename="../src/tasks/ExportTasks.cpp" line="139"/>
            <source>Nothing to export: multiple alignment is empty</source>
            <translation>无可导出内容：多序列比对为空</translation>
        </message>
    </context>
    <context>
        <name>U2::ExportMSA2SequencesTask</name>
        <message>
            <location filename="../src/tasks/ExportTasks.cpp" line="83"/>
            <source>Export alignment as sequence to %1</source>
            <translation>将比对以序列格式导出到 %1</translation>
        </message>
    </context>
    <context>
        <name>U2::FastaFormat</name>
        <message>
            <location filename="../src/FastaFormat.cpp" line="53"/>
            <source>FASTA format is a text-based format for representing either nucleotide sequences or peptide sequences, in which base pairs or amino acids are represented using single-letter codes. The format also allows for sequence names and comments to precede the sequences.</source>
            <translation>FASTA 格式是一种基于文本的格式，用于表示核苷酸序列或肽序列，其中碱基或氨基酸使用单字母代码表示。该格式还允许在序列前添加序列名称和注释。</translation>
        </message>
        <message>
            <location filename="../src/FastaFormat.cpp" line="145"/>
            <source>First line is not a FASTA header</source>
            <translation>首行不是 FASTA 标题行</translation>
        </message>
        <message>
            <location filename="../src/FastaFormat.cpp" line="241"/>
            <source>File "%1" contains too many sequences to be displayed. However, you can process these data using instruments from the menu &lt;i&gt;Tools -&gt; NGS data analysis&lt;/i&gt; or pipelines built with Workflow Designer.</source>
            <translation>文件"%1"包含过多序列，无法显示。但您可以使用菜单&lt;i&gt;工具 -&gt; NGS 数据分析&lt;/i&gt;中的工具或工作流设计器构建的流程来处理这些数据。</translation>
        </message>
        <message>
            <location filename="../src/FastaFormat.cpp" line="272"/>
            <source>The file format is invalid.</source>
            <translation>文件格式无效。</translation>
        </message>
        <message>
            <location filename="../src/FastaFormat.cpp" line="280"/>
            <source>FASTA header is found in the file, but no sequence data are provided.</source>
            <translation>文件中有 FASTA 头，但未提供序列数据。</translation>
        </message>
        <message>
            <location filename="../src/FastaFormat.cpp" line="283"/>
            <source>Loaded sequences: %1. 
</source>
            <translation>已加载序列：%1。
</translation>
        </message>
        <message>
            <location filename="../src/FastaFormat.cpp" line="284"/>
            <source>Skipped sequences: %1. 
</source>
            <translation>已跳过序列：%1。
</translation>
        </message>
        <message>
            <location filename="../src/FastaFormat.cpp" line="285"/>
            <source>The following sequences are empty: 
%1</source>
            <translation>以下序列为空：
%1</translation>
        </message>
        <message>
            <location filename="../src/FastaFormat.cpp" line="300"/>
            <source>Too many sequences (%1) to add to annotation table</source>
            <translation>序列数量过多（%1），无法添加到注释表</translation>
        </message>
        <message>
            <location filename="../src/FastaFormat.cpp" line="472"/>
            <source>Unreferenced sequence in the beginning of patterns: %1</source>
            <translation>模式开头的未引用序列：%1</translation>
        </message>
        <message>
            <location filename="../src/FastaFormat.cpp" line="50"/>
            <source>FASTA</source>
            <translation>FASTA</translation>
        </message>
    </context>
    <context>
        <name>U2::FastqFormat</name>
        <message>
            <location filename="../src/FastqFormat.cpp" line="57"/>
            <source>FASTQ</source>
            <translation>FASTQ</translation>
        </message>
        <message>
            <location filename="../src/FastqFormat.cpp" line="58"/>
            <source>FASTQ format is a text-based format for storing both a biological sequence (usually nucleotide sequence) and its corresponding quality scores.         Both the sequence letter and quality score are encoded with a single ASCII character for brevity.         It was originally developed at the Wellcome Trust Sanger Institute to bundle a FASTA sequence and its quality data,         but has recently become the de facto standard for storing the output of high throughput sequencing instruments.</source>
            <translation>FASTQ 格式是一种基于文本的格式，用于同时存储生物序列（通常为核苷酸序列）及其对应的质量值。序列字母和质量值均使用单个 ASCII 字符编码以节省空间。该格式最初由 Wellcome Trust Sanger 研究所开发，用于将 FASTA 序列及其质量数据打包，现已成为存储高通量测序仪器输出的事实标准。</translation>
        </message>
        <message>
            <location filename="../src/FastqFormat.cpp" line="149"/>
            <location filename="../src/FastqFormat.cpp" line="156"/>
            <source>Error while trying to find sequence name start</source>
            <translation>查找序列名称起始位置时出错</translation>
        </message>
        <message>
            <location filename="../src/FastqFormat.cpp" line="176"/>
            <location filename="../src/FastqFormat.cpp" line="208"/>
            <source>Error while reading sequence</source>
            <translation>读取序列时出错</translation>
        </message>
        <message>
            <location filename="../src/FastqFormat.cpp" line="340"/>
            <source>Sequence name differs from quality scores name: %1 and %2</source>
            <translation>序列名称与质量值名称不一致：%1 和 %2</translation>
        </message>
        <message>
            <location filename="../src/FastqFormat.cpp" line="359"/>
            <source>Bad quality scores: inconsistent size.</source>
            <translation>质量值无效：长度不一致。</translation>
        </message>
        <message>
            <location filename="../src/FastqFormat.cpp" line="374"/>
            <source>File "%1" contains too many sequences to be displayed. However, you can process these data using instruments from the menu &lt;i&gt;Tools -&gt; NGS data analysis&lt;/i&gt; or pipelines built with Workflow Designer.</source>
            <translation>文件"%1"包含过多序列，无法显示。但您可以使用菜单&lt;i&gt;工具 -&gt; NGS 数据分析&lt;/i&gt;中的工具或工作流设计器构建的流程来处理这些数据。</translation>
        </message>
        <message>
            <location filename="../src/FastqFormat.cpp" line="569"/>
            <source>Not a valid FASTQ file, sequence name differs from quality scores name</source>
            <translation>无效的 FASTQ 文件：序列名称与质量值名称不一致</translation>
        </message>
        <message>
            <location filename="../src/FastqFormat.cpp" line="577"/>
            <source>Not a valid FASTQ file. Bad quality scores: inconsistent size.</source>
            <translation>无效的 FASTQ 文件。质量值无效：长度不一致。</translation>
        </message>
    </context>
    <context>
        <name>U2::FpkmTrackingFormat</name>
        <message>
            <location filename="../src/FpkmTrackingFormat.cpp" line="85"/>
            <source>FPKM Tracking Format</source>
            <translation>FPKM 追踪格式</translation>
        </message>
        <message>
            <location filename="../src/FpkmTrackingFormat.cpp" line="86"/>
            <source>The FPKM (fragments per kilobase of exon model per million mapped fragments) Tracking Format is a native Cufflinks format to output estimated expression values.</source>
            <translation>FPKM（每百万比对片段中每千碱基外显子模型的片段数）追踪格式是 Cufflinks 的原生格式，用于输出估算的表达量值。</translation>
        </message>
        <message>
            <location filename="../src/FpkmTrackingFormat.cpp" line="150"/>
            <source>FPKM Tracking Format parsing error: incorrect number of fields at line %1!</source>
            <translation>FPKM 追踪格式解析错误：第 %1 行字段数不正确！</translation>
        </message>
        <message>
            <location filename="../src/FpkmTrackingFormat.cpp" line="155"/>
            <source>FPKM Tracking Format parsing error: a field at line %1 is empty!</source>
            <translation>FPKM 追踪格式解析错误：第 %1 行存在空字段！</translation>
        </message>
        <message>
            <location filename="../src/FpkmTrackingFormat.cpp" line="160"/>
            <source>FPKM Tracking Format parsing error: incorrect coordinates at line %1!</source>
            <translation>FPKM 追踪格式解析错误：第 %1 行坐标不正确！</translation>
        </message>
        <message>
            <location filename="../src/FpkmTrackingFormat.cpp" line="172"/>
            <source>FPKM Tracking Format parsing error: different sequence names were detected in an input file. Sequence name '%1' is used.</source>
            <translation>FPKM 追踪格式解析错误：在输入文件中检测到不同的序列名称。已使用序列名称'%1'。</translation>
        </message>
        <message>
            <location filename="../src/FpkmTrackingFormat.cpp" line="188"/>
            <source>FPKM Tracking Format parsing error: tracking ID value is empty at line %1!</source>
            <translation>FPKM 追踪格式解析错误：第 %1 行追踪 ID 值为空！</translation>
        </message>
        <message>
            <location filename="../src/FpkmTrackingFormat.cpp" line="212"/>
            <source>FPKM Tracking Format parsing error: incorrect length value at line %1!</source>
            <translation>FPKM 追踪格式解析错误：第 %1 行长度值不正确！</translation>
        </message>
        <message>
            <location filename="../src/FpkmTrackingFormat.cpp" line="218"/>
            <source>FPKM Tracking Format parsing error: incorrect coverage value at line %1!</source>
            <translation>FPKM 追踪格式解析错误：第 %1 行覆盖率值不正确！</translation>
        </message>
        <message>
            <location filename="../src/FpkmTrackingFormat.cpp" line="495"/>
            <source>Skipped qualifier '%1' while saving a FPKM header.</source>
            <translation>保存 FPKM 标题时跳过了修饰符'%1'。</translation>
        </message>
        <message>
            <location filename="../src/FpkmTrackingFormat.cpp" line="561"/>
            <source>FPKM Tracking Format saving error: tracking ID shouldn't be empty!</source>
            <translation>FPKM 追踪格式保存错误：追踪 ID 不能为空！</translation>
        </message>
        <message>
            <location filename="../src/FpkmTrackingFormat.cpp" line="585"/>
            <source>FPKM Tracking Format saving error: failed to parse locus qualifier '%1', writing it to the output file anyway!</source>
            <translation>FPKM 追踪格式保存错误：无法解析位点修饰符'%1'，仍将写入输出文件！</translation>
        </message>
        <message>
            <location filename="../src/FpkmTrackingFormat.cpp" line="593"/>
            <source>FPKM Tracking Format saving error: an annotation region (%1, %2) differs from the information stored in the 'locus' qualifier (%3, %4). Writing the 'locus' qualifier to output!</source>
            <translation>FPKM 追踪格式保存错误：注释区域（%1，%2）与'locus'修饰符中存储的信息（%3，%4）不一致。已将'locus'修饰符写入输出！</translation>
        </message>
        <message>
            <location filename="../src/FpkmTrackingFormat.cpp" line="626"/>
            <source>FPKM Tracking Format saving error: one or more errors occurred while saving a file, see TRACE log for details!</source>
            <translation>FPKM 追踪格式保存错误：保存文件时发生了一个或多个错误，详见 TRACE 日志！</translation>
        </message>
        <message>
            <source>FPKM Tracking Format saving: 'tracking ID' shouldn't be empty!</source>
            <translation>保存 FPKM Tracking 格式时出错：“tracking ID”不能为空！</translation>
        </message>
        <message>
            <source>FPKM Tracking Format saving: failed to parse locus qualifier '%1', writing it to the output file anyway!</source>
            <translation>保存 FPKM Tracking 格式时出错：无法解析 locus 限定符“%1”，仍将其写入输出文件！</translation>
        </message>
        <message>
            <source>FPKM Tracking Format saving: an annotation region (%1, %2) differs from the information stored in the 'locus' qualifier (%3, %4). Writing the 'locus' qualifier to output!</source>
            <translation>保存 FPKM Tracking 格式时出错：注释区域（%1, %2）与“locus”限定符中存储的信息（%3, %4）不一致。将把“locus”限定符写入输出！</translation>
        </message>
    </context>
    <context>
        <name>U2::GFFFormat</name>
        <message>
            <location filename="../src/GFFFormat.cpp" line="55"/>
            <source>GFF</source>
            <translation>GFF</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="56"/>
            <source>GFF is a format used for storing features and annotations</source>
            <translation>GFF 是用于存储特征和注释的格式</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="100"/>
            <source>Parsing error: invalid header</source>
            <translation>解析错误：无效的标题行</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="104"/>
            <source>Parsing error: file does not contain version header</source>
            <translation>解析错误：文件不包含版本标题行</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="108"/>
            <source>Parsing error: format version is not an integer</source>
            <translation>解析错误：格式版本不是整数</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="112"/>
            <source>Parsing error: GFF version %1 is not supported</source>
            <translation>解析错误：不支持 GFF 版本 %1</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="226"/>
            <source>File "%1" contains too many sequences to be displayed. However, you can process these data using instruments from the menu &lt;i&gt;Tools -&gt; NGS data analysis&lt;/i&gt; or pipelines built with Workflow Designer.</source>
            <translation>文件"%1"包含的序列过多，无法显示。但您可以使用菜单 &lt;i&gt;工具 -&gt; NGS 数据分析&lt;/i&gt; 中的工具或用工作流设计器构建的管道处理这些数据。</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="282"/>
            <source>Parsing error: file contains empty line %1, line skipped</source>
            <translation>解析错误：文件包含空行 %1，已跳过该行</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="322"/>
            <source>Parsing error: sequence in FASTA sequence has whitespaces at line %1</source>
            <translation>解析错误：FASTA 序列在第 %1 行含有空白字符</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="329"/>
            <source>Parsing error: too few fields at line %1</source>
            <translation>解析错误：第 %1 行字段数不足</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="335"/>
            <source>Parsing error: start position at line %1 is not integer</source>
            <translation>解析错误：第 %1 行起始位置不是整数</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="341"/>
            <source>Parsing error: end position at line %1 is not integer</source>
            <translation>解析错误：第 %1 行终止位置不是整数</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="346"/>
            <source>Parsing error: incorrect annotation region at line %1</source>
            <translation>解析错误：第 %1 行注释区域不正确</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="397"/>
            <source>Parsing error: incorrect attributes field %1 at line %2</source>
            <translation>解析错误：第 %2 行属性字段 %1 不正确</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="436"/>
            <source>Parsing error: incorrect score parameter at line %1. Score can be a float number or '.' symbol</source>
            <translation>解析错误：第 %1 行得分参数不正确。得分可以是浮点数或'.'符号</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="446"/>
            <source>Parsing error: incorrect frame parameter at line %1. Frame can be a number between 0-2 or '.' symbol</source>
            <translation>解析错误：第 %1 行阅读框参数不正确。阅读框可以是 0-2 之间的数字或'.'符号</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="456"/>
            <source>Parsing error: incorrect strand patameter at line %1. Strand can be '+','-' or '.'</source>
            <translation>解析错误：第 %1 行链参数不正确。链可以是'+'、'-'或'.'</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="514"/>
            <source>One or more sequences in this file don't have names. Their names are generated automatically.</source>
            <translation>该文件中一个或多个序列没有名称，其名称已自动生成。</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="634"/>
            <source>Can not detect chromosome name. 'Chr' name will be used.</source>
            <translation>无法检测染色体名称，将使用'Chr'作为名称。</translation>
        </message>
        <message>
            <location filename="../src/GFFFormat.cpp" line="387"/>
            <source>Wrong location for joined annotation at line %1. Line was skipped.</source>
            <translation>第 %1 行合并注释位置错误，已跳过该行。</translation>
        </message>
    </context>
    <context>
        <name>U2::GTFFormat</name>
        <message>
            <location filename="../src/GTFFormat.cpp" line="99"/>
            <source>GTF</source>
            <translation>GTF</translation>
        </message>
        <message>
            <location filename="../src/GTFFormat.cpp" line="100"/>
            <source>The Gene transfer format (GTF) is a file format used to hold information about gene structure.</source>
            <translation>基因转移格式（GTF）是一种用于存储基因结构信息的文件格式。</translation>
        </message>
        <message>
            <location filename="../src/GTFFormat.cpp" line="154"/>
            <source>GTF parsing error: incorrect number of fields at line %1!</source>
            <translation>GTF 解析错误：第 %1 行字段数不正确！</translation>
        </message>
        <message>
            <location filename="../src/GTFFormat.cpp" line="159"/>
            <source>GTF parsing error: a field at line %1 is empty!</source>
            <translation>GTF 解析错误：第 %1 行某字段为空！</translation>
        </message>
        <message>
            <location filename="../src/GTFFormat.cpp" line="164"/>
            <source>GTF parsing error: incorrect coordinates at line %1!</source>
            <translation>GTF 解析错误：第 %1 行坐标不正确！</translation>
        </message>
        <message>
            <location filename="../src/GTFFormat.cpp" line="188"/>
            <source>GTF parsing error: incorrect score value "%1" at line %2!</source>
            <translation>GTF 解析错误：第 %2 行得分值"%1"不正确！</translation>
        </message>
        <message>
            <location filename="../src/GTFFormat.cpp" line="197"/>
            <source>GTF parsing error: incorrect frame value "%1" at line %2!</source>
            <translation>GTF 解析错误：第 %2 行阅读框值"%1"不正确！</translation>
        </message>
        <message>
            <location filename="../src/GTFFormat.cpp" line="218"/>
            <source>GTF parsing error: invalid attributes format at line %1!</source>
            <translation>GTF 解析错误：第 %1 行属性格式无效！</translation>
        </message>
        <message>
            <location filename="../src/GTFFormat.cpp" line="226"/>
            <source>GTF parsing error: incorrect strand value "%1" at line %2!</source>
            <translation>GTF 解析错误：第 %2 行链值"%1"不正确！</translation>
        </message>
        <message>
            <location filename="../src/GTFFormat.cpp" line="273"/>
            <source>File "%1" contains too many annotation tables to be displayed. However, you can process these data using pipelines built with Workflow Designer.</source>
            <translation>文件"%1"包含的注释表过多，无法显示。但您可以使用工作流设计器构建的管道处理这些数据。</translation>
        </message>
        <message>
            <location filename="../src/GTFFormat.cpp" line="541"/>
            <source>Can not detect chromosome name. 'Chr' name will be used.</source>
            <translation>无法检测染色体名称，将使用'Chr'作为名称。</translation>
        </message>
    </context>
    <context>
        <name>U2::Genbank::LocationParser</name>
        <message>
            <location filename="../src/GenbankLocationParser.cpp" line="353"/>
            <location filename="../src/GenbankLocationParser.cpp" line="422"/>
            <source>'a single base from a range' in combination with 'sequence span' is not supported</source>
            <translation>'区间中的单个碱基'与'序列跨度'的组合不受支持</translation>
        </message>
        <message>
            <location filename="../src/GenbankLocationParser.cpp" line="356"/>
            <source>Ignoring '&lt;' at start position</source>
            <translation>已忽略起始位置的'&lt;'</translation>
        </message>
        <message>
            <location filename="../src/GenbankLocationParser.cpp" line="425"/>
            <source>Ignoring '&gt;' at end position</source>
            <translation>已忽略终止位置的'&gt;'</translation>
        </message>
        <message>
            <location filename="../src/GenbankLocationParser.cpp" line="488"/>
            <source>Wrong token after JOIN %1</source>
            <translation>JOIN 后出现错误标记 %1</translation>
        </message>
        <message>
            <location filename="../src/GenbankLocationParser.cpp" line="493"/>
            <source>Wrong token after JOIN  - order %1</source>
            <translation>JOIN - order 后出现错误标记 %1</translation>
        </message>
        <message>
            <location filename="../src/GenbankLocationParser.cpp" line="502"/>
            <source>Can't parse location on JOIN</source>
            <translation>无法解析 JOIN 位置</translation>
        </message>
        <message>
            <location filename="../src/GenbankLocationParser.cpp" line="508"/>
            <location filename="../src/GenbankLocationParser.cpp" line="534"/>
            <location filename="../src/GenbankLocationParser.cpp" line="555"/>
            <location filename="../src/GenbankLocationParser.cpp" line="601"/>
            <source>Must be RIGHT_PARENTHESIS instead of %1</source>
            <translation>应为 RIGHT_PARENTHESIS 而非 %1</translation>
        </message>
        <message>
            <location filename="../src/GenbankLocationParser.cpp" line="514"/>
            <source>Wrong token after ORDER %1</source>
            <translation>ORDER 后出现错误标记 %1</translation>
        </message>
        <message>
            <location filename="../src/GenbankLocationParser.cpp" line="519"/>
            <source>Wrong token after ORDER - join %1</source>
            <translation>ORDER - join 后出现错误标记 %1</translation>
        </message>
        <message>
            <location filename="../src/GenbankLocationParser.cpp" line="528"/>
            <source>Can't parse location on ORDER</source>
            <translation>无法解析 ORDER 位置</translation>
        </message>
        <message>
            <location filename="../src/GenbankLocationParser.cpp" line="540"/>
            <source>Wrong token after BOND %1</source>
            <translation>BOND 后出现错误标记 %1</translation>
        </message>
        <message>
            <location filename="../src/GenbankLocationParser.cpp" line="549"/>
            <source>Can't parse location on BONDs</source>
            <translation>无法解析 BOND 位置</translation>
        </message>
        <message>
            <location filename="../src/GenbankLocationParser.cpp" line="577"/>
            <source>Must be LEFT_PARENTHESIS instead of %1</source>
            <translation>应为 LEFT_PARENTHESIS 而非 %1</translation>
        </message>
        <message>
            <location filename="../src/GenbankLocationParser.cpp" line="594"/>
            <source>Can't parse location on COMPLEMENT</source>
            <translation>无法解析 COMPLEMENT 位置</translation>
        </message>
    </context>
    <context>
        <name>U2::GenbankPlainTextFormat</name>
        <message>
            <location filename="../src/GenbankPlainTextFormat.cpp" line="402"/>
            <location filename="../src/GenbankPlainTextFormat.cpp" line="647"/>
            <location filename="../src/GenbankPlainTextFormat.cpp" line="652"/>
            <location filename="../src/GenbankPlainTextFormat.cpp" line="658"/>
            <location filename="../src/GenbankPlainTextFormat.cpp" line="800"/>
            <location filename="../src/GenbankPlainTextFormat.cpp" line="828"/>
            <location filename="../src/GenbankPlainTextFormat.cpp" line="835"/>
            <location filename="../src/GenbankPlainTextFormat.cpp" line="842"/>
            <location filename="../src/GenbankPlainTextFormat.cpp" line="852"/>
            <source>Error writing document</source>
            <translation>写入文档时出错</translation>
        </message>
        <message>
            <location filename="../src/GenbankPlainTextFormat.cpp" line="46"/>
            <source>GenBank</source>
            <translation>GenBank</translation>
        </message>
        <message>
            <location filename="../src/GenbankPlainTextFormat.cpp" line="48"/>
            <source>GenBank Flat File Format is a rich format for storing sequences and associated annotations</source>
            <translation>GenBank Flat File 格式是一种用于存储序列及相关注释的丰富格式</translation>
        </message>
        <message>
            <location filename="../src/GenbankPlainTextFormat.cpp" line="102"/>
            <source>LOCUS is not the first line</source>
            <translation>LOCUS 不是第一行</translation>
        </message>
        <message>
            <location filename="../src/GenbankPlainTextFormat.cpp" line="122"/>
            <source>Error parsing LOCUS line</source>
            <translation>解析 LOCUS 行时出错</translation>
        </message>
        <message>
            <location filename="../src/GenbankPlainTextFormat.cpp" line="187"/>
            <source>incomplete SOURCE record</source>
            <translation>SOURCE 记录不完整</translation>
        </message>
        <message>
            <location filename="../src/GenbankPlainTextFormat.cpp" line="812"/>
            <source>Invalid annotation table!</source>
            <translation>注释表无效！</translation>
        </message>
    </context>
    <context>
        <name>U2::GzipDecompressTask</name>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="128"/>
            <source>Decompression task</source>
            <translation>解压任务</translation>
        </message>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="132"/>
            <source>'%1' is not zipped file</source>
            <translation>'%1' 不是压缩文件</translation>
        </message>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="137"/>
            <source>Start decompression '%1'</source>
            <translation>开始解压 '%1'</translation>
        </message>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="162"/>
            <source>Can not open output file '%1'</source>
            <translation>无法打开输出文件 '%1'</translation>
        </message>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="168"/>
            <source>Can not open input file '%1'</source>
            <translation>无法打开输入文件 '%1'</translation>
        </message>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="183"/>
            <source>Error reading file</source>
            <translation>读取文件时出错</translation>
        </message>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="189"/>
            <source>Error writing to file</source>
            <translation>写入文件时出错</translation>
        </message>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="194"/>
            <source>Decompression finished</source>
            <translation>解压完成</translation>
        </message>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="199"/>
            <source>Decompression task was finished with an error: %1</source>
            <translation>解压任务因错误结束：%1</translation>
        </message>
        <message>
            <location filename="../src/tasks/BgzipTask.cpp" line="201"/>
            <source>Decompression task was finished. A new decompressed file is: &lt;a href="%1"&gt;%1&lt;/a&gt;</source>
            <translation>解压任务已完成。新的解压文件为：&lt;a href="%1"&gt;%1&lt;/a&gt;</translation>
        </message>
    </context>
    <context>
        <name>U2::InfoPartParser</name>
        <message>
            <location filename="../src/util/SnpeffInfoParser.cpp" line="111"/>
            <source>Too few values in the entry: '%1'. Expected at least %2 values.</source>
            <translation>条目 '%1' 中的值过少，至少需要 %2 个值。</translation>
        </message>
        <message>
            <location filename="../src/util/SnpeffInfoParser.cpp" line="131"/>
            <source>Too many values in the entry '%1', extra entries are ignored</source>
            <translation>条目 '%1' 中的值过多，多余的条目将被忽略</translation>
        </message>
    </context>
    <context>
        <name>U2::KrakenResultsPlainTextFormat</name>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="57"/>
            <source>Kraken results</source>
            <translation>Kraken 结果</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="58"/>
            <source>Kraken classification results text format</source>
            <translation>Kraken 分类结果文本格式</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="116"/>
            <source>Error on line %1, line contains paired results opposite of previous lines in file.</source>
            <translation>第 %1 行错误，该行包含成对结果，与前序行不一致。</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="120"/>
            <source>Error on line %1, line contains single results opposite of previous lines in file.</source>
            <translation>第 %1 行错误，该行包含单个结果，与前序行不一致。</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="126"/>
            <source>Error on line %1, 1st word should be "C" or "U".</source>
            <translation>第 %1 行错误，第 1 个词应为 "C" 或 "U"。</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="133"/>
            <source>Error on line %1, 3rd word should be number.</source>
            <translation>第 %1 行错误，第 3 个词应为数字。</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="135"/>
            <source>Error on line %1, 3rd word should be number greater or equal zero.</source>
            <translation>第 %1 行错误，第 3 个词应为大于或等于零的数字。</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="142"/>
            <source>Error on line %1, 4th word should be number.</source>
            <translation>第 %1 行错误，第 4 个词应为数字。</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="144"/>
            <source>Error on line %1, 4th word should be number greater than zero.</source>
            <translation>第 %1 行错误，第 4 个词应为大于零的数字。</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="151"/>
            <source>Error on line %1, 4th word not match format "&lt;number&gt;|&lt;number&gt;".</source>
            <translation>第 %1 行错误，第 4 个词不符合格式 "&lt;number&gt;|&lt;number&gt;"。</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="154"/>
            <source>Error on line %1, 4th word, first element of the pair should be a number.</source>
            <translation>第 %1 行错误，第 4 个词中，对的第一元素应为数字。</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="156"/>
            <source>Error on line %1, 4th, first element of the pair should be number greater than zero.</source>
            <translation>第 %1 行错误，第 4 个词中，对的第一元素应为大于零的数字。</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="160"/>
            <source>Error on line %1, 4th word, second element of the pair should be a number.</source>
            <translation>第 %1 行错误，第 4 个词中，对的第二元素应为数字。</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="162"/>
            <source>Error on line %1, 4th, second element of the pair should be number greater than zero.</source>
            <translation>第 %1 行错误，第 4 个词中，对的第二元素应为大于零的数字。</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="182"/>
            <source>Error on line %1, %2th word not match format "&lt;string_or_number&gt;:&lt;number&gt;".</source>
            <translation>第 %1 行错误，第 %2 个词不符合格式 "&lt;string_or_number&gt;:&lt;number&gt;"。</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="185"/>
            <source>Error on line %1, %2th word second element of the pair is not a number.</source>
            <translation>第 %1 行错误，第 %2 个词中，对的第二元素不是数字。</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="186"/>
            <source>Error on line %1, %2th word second element of the pair should be number greater than zero.</source>
            <translation>第 %1 行错误，第 %2 个词中，对的第二元素应为大于零的数字。</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="202"/>
            <source>Summary fragment length %1 should be less or equal sequence length %2.</source>
            <translation>摘要片段长度 %1 应小于或等于序列长度 %2。</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="221"/>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="225"/>
            <source>Sequence %1 skipped, because no classified result found</source>
            <translation>序列 %1 已跳过，未找到分类结果。</translation>
        </message>
        <message>
            <location filename="../src/KrakenResultsPlainTextFormat.cpp" line="239"/>
            <source>Two or more classification results with same sequence name "%1" were found.They will be merged in one annotation table</source>
            <translation>找到两个或更多具有相同序列名称 "%1" 的分类结果，它们将被合并到一个注释表中。</translation>
        </message>
    </context>
    <context>
        <name>U2::LoadConvertAndSaveSnpeffVariationsToAnnotationsTask</name>
        <message>
            <location filename="../src/tasks/ConvertSnpeffVariationsToAnnotationsTask.cpp" line="118"/>
            <source>Load file and convert SnpEff variations to annotations task</source>
            <translation>加载文件并将 SnpEff 变异转换为注释任务</translation>
        </message>
        <message>
            <location filename="../src/tasks/ConvertSnpeffVariationsToAnnotationsTask.cpp" line="157"/>
            <source>'%1' load failed, the result document is NULL</source>
            <translation>'%1' 加载失败，结果文档为 NULL。</translation>
        </message>
        <message>
            <location filename="../src/tasks/ConvertSnpeffVariationsToAnnotationsTask.cpp" line="161"/>
            <source>File '%1' doesn't contain variation tracks</source>
            <translation>文件 '%1' 不包含变异轨道。</translation>
        </message>
    </context>
    <context>
        <name>U2::MSFFormat</name>
        <message>
            <location filename="../src/MSFFormat.cpp" line="57"/>
            <source>MSF</source>
            <translation>MSF</translation>
        </message>
        <message>
            <location filename="../src/MSFFormat.cpp" line="59"/>
            <source>MSF format is used to store multiple aligned sequences. Files include the sequence name and the sequence itself, which is usually aligned with other sequences in the file.</source>
            <translation>MSF 格式用于存储多序列比对。文件包含序列名称和序列本身，通常与文件中的其他序列进行比对。</translation>
        </message>
        <message>
            <location filename="../src/MSFFormat.cpp" line="154"/>
            <source>File check sum is incorrect: expected value: %1, current value %2</source>
            <translation>文件校验和不正确：期望值：%1，当前值 %2</translation>
        </message>
        <message>
            <location filename="../src/MSFFormat.cpp" line="177"/>
            <source>MSF: too many rows in the block, line: %1</source>
            <translation>MSF：块中行数过多，行：%1</translation>
        </message>
        <message>
            <location filename="../src/MSFFormat.cpp" line="180"/>
            <source>MSF: can't find name and value separator spacing, line: %1</source>
            <translation>MSF：未找到名称与值的分隔空格，行：%1</translation>
        </message>
        <message>
            <location filename="../src/MSFFormat.cpp" line="184"/>
            <source>MSF: row names do not match: %1 vs %2, line: %3</source>
            <translation>MSF：行名称不匹配：%1 与 %2，行：%3</translation>
        </message>
        <message>
            <location filename="../src/MSFFormat.cpp" line="201"/>
            <source>Unexpected check sum in the row number %1, name: %2; expected value: %3, current value %4</source>
            <translation>第 %1 行（名称：%2）校验和不符合预期；期望值：%3，当前值 %4</translation>
        </message>
        <message>
            <location filename="../src/MSFFormat.cpp" line="208"/>
            <source>Alphabet unknown</source>
            <translation>字符集未知</translation>
        </message>
    </context>
    <context>
        <name>U2::MegaFormat</name>
        <message>
            <location filename="../src/MegaFormat.cpp" line="54"/>
            <source>Mega</source>
            <translation>Mega</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="55"/>
            <source>Mega is a file format of native MEGA program</source>
            <translation>Mega 是 MEGA 程序的专有文件格式</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="316"/>
            <source>Found sequences of different sizes</source>
            <translation>发现长度不同的序列</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="153"/>
            <source>Bad name of sequence</source>
            <translation>序列名称无效</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="173"/>
            <source>Unexpected # in comments</source>
            <translation>注释中出现意外的 #</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="182"/>
            <source>A comment has not end</source>
            <translation>注释未结束</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="206"/>
            <source>Unexpected symbol between comments</source>
            <translation>注释之间出现意外符号</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="264"/>
            <source>Incorrect format</source>
            <translation>格式不正确</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="277"/>
            <source>Identical symbol at the first sequence</source>
            <translation>第一条序列中存在相同符号</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="298"/>
            <source>Incorrect order of sequences' names</source>
            <translation>序列名称顺序不正确</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="304"/>
            <source>Incorrect sequence</source>
            <translation>序列不正确</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="324"/>
            <source>Alphabet is unknown</source>
            <translation>字符集未知</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="395"/>
            <location filename="../src/MegaFormat.cpp" line="402"/>
            <source>No header</source>
            <translation>无文件头</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="396"/>
            <source>No # before header</source>
            <translation>文件头前缺少 #</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="403"/>
            <source>Not MEGA-header</source>
            <translation>非 MEGA 文件头</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="426"/>
            <location filename="../src/MegaFormat.cpp" line="435"/>
            <location filename="../src/MegaFormat.cpp" line="460"/>
            <source>No data in file</source>
            <translation>文件中无数据</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="441"/>
            <location filename="../src/MegaFormat.cpp" line="446"/>
            <source>Incorrect title</source>
            <translation>标题不正确</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="492"/>
            <source>Sequence has empty part</source>
            <translation>序列包含空段</translation>
        </message>
        <message>
            <location filename="../src/MegaFormat.cpp" line="512"/>
            <source>Bad symbols in a sequence</source>
            <translation>序列中包含无效符号</translation>
        </message>
    </context>
    <context>
        <name>U2::NEXUSFormat</name>
        <message>
            <location filename="../src/NEXUSFormat.cpp" line="51"/>
            <source>NEXUS</source>
            <translation>NEXUS</translation>
        </message>
        <message>
            <location filename="../src/NEXUSFormat.cpp" line="52"/>
            <source>Nexus is a multiple alignment and phylogenetic trees file format</source>
            <translation>Nexus 是多序列比对和系统发生树文件格式</translation>
        </message>
        <message>
            <location filename="../src/NEXUSFormat.cpp" line="724"/>
            <source>#NEXUS header missing</source>
            <translation>缺少 #NEXUS 文件头</translation>
        </message>
    </context>
    <context>
        <name>U2::NewickFormat</name>
        <message>
            <location filename="../src/NewickFormat.cpp" line="38"/>
            <source>Newick Standard</source>
            <translation>Newick 标准</translation>
        </message>
        <message>
            <location filename="../src/NewickFormat.cpp" line="39"/>
            <source>Newick is a simple format used to write out trees in a text file</source>
            <translation>Newick 是一种将树写入文本文件的简单格式</translation>
        </message>
    </context>
    <context>
        <name>U2::PDBFormat</name>
        <message>
            <location filename="../src/PDBFormat.cpp" line="214"/>
            <source>Line is too long</source>
            <translation>行过长</translation>
        </message>
        <message>
            <location filename="../src/PDBFormat.cpp" line="57"/>
            <source>The Protein Data Bank (PDB) format provides a standard representation for macromolecular structure data derived from X-ray diffraction and NMR studies.</source>
            <translation>蛋白质数据库（PDB）格式为 X 射线衍射和 NMR 研究中获得的大分子结构数据提供了标准表示。</translation>
        </message>
        <message>
            <location filename="../src/PDBFormat.cpp" line="194"/>
            <source>Inconsistent atom indexes in pdb file: %1.</source>
            <translation>pdb 文件中原子索引不一致：%1。</translation>
        </message>
        <message>
            <location filename="../src/PDBFormat.cpp" line="276"/>
            <source>Some mandatory records are absent</source>
            <translation>缺少部分必需记录</translation>
        </message>
        <message>
            <location filename="../src/PDBFormat.cpp" line="417"/>
            <source>PDB warning: unknown residue name: %1</source>
            <translation>PDB 警告：未知残基名称：%1</translation>
        </message>
        <message>
            <location filename="../src/PDBFormat.cpp" line="504"/>
            <source>Invalid secondary structure record</source>
            <translation>无效的二级结构记录</translation>
        </message>
        <message>
            <location filename="../src/PDBFormat.cpp" line="538"/>
            <source>Invalid SEQRES: less then 24 characters</source>
            <translation>无效的 SEQRES：少于 24 个字符</translation>
        </message>
        <message>
            <location filename="../src/PDBFormat.cpp" line="56"/>
            <source>PDB</source>
            <translation>PDB</translation>
        </message>
    </context>
    <context>
        <name>U2::PDWFormat</name>
        <message>
            <location filename="../src/PDWFormat.cpp" line="56"/>
            <source>pDRAW</source>
            <translation>pDRAW</translation>
        </message>
        <message>
            <location filename="../src/PDWFormat.cpp" line="57"/>
            <source>pDRAW is a sequence file format used by pDRAW software</source>
            <translation>pDRAW 是 pDRAW 软件使用的序列文件格式</translation>
        </message>
        <message>
            <location filename="../src/PDWFormat.cpp" line="96"/>
            <location filename="../src/PDWFormat.cpp" line="186"/>
            <source>Line is too long</source>
            <translation>行过长</translation>
        </message>
    </context>
    <context>
        <name>U2::PairedFastqComparator</name>
        <message>
            <location filename="../src/util/PairedFastqComparator.cpp" line="71"/>
            <source>Too much reads without a pair (&gt;%1). Check the input data are set correctly.</source>
            <translation>未配对的读段过多（&gt;%1）。请检查输入数据设置是否正确。</translation>
        </message>
    </context>
    <context>
        <name>U2::PhylipFormat</name>
        <message>
            <location filename="../src/PhylipFormat.cpp" line="78"/>
            <source>Wrong row count. Header: %1, actual: %2</source>
            <translation>行数错误。表头：%1，实际：%2</translation>
        </message>
        <message>
            <location filename="../src/PhylipFormat.cpp" line="80"/>
            <source>Wrong column count. Header: %1, actual: %2</source>
            <translation>列数错误。表头：%1，实际：%2</translation>
        </message>
        <message>
            <location filename="../src/PhylipFormat.cpp" line="85"/>
            <source>PHYLIP multiple alignment format for phylogenetic applications.</source>
            <translation>PHYLIP 多序列比对格式，用于系统发生分析。</translation>
        </message>
        <message>
            <location filename="../src/PhylipFormat.cpp" line="90"/>
            <source>Incorrect number of objects in document: %1</source>
            <translation>文档中对象数量不正确：%1</translation>
        </message>
        <message>
            <location filename="../src/PhylipFormat.cpp" line="109"/>
            <source>Alphabet is unknown</source>
            <translation>未知字母表</translation>
        </message>
        <message>
            <location filename="../src/PhylipFormat.cpp" line="144"/>
            <location filename="../src/PhylipFormat.cpp" line="257"/>
            <source>Failed to find MSA object to store</source>
            <translation>未找到要存储的 MSA 对象</translation>
        </message>
        <message>
            <location filename="../src/PhylipFormat.cpp" line="221"/>
            <location filename="../src/PhylipFormat.cpp" line="350"/>
            <source>Failed to parse header line</source>
            <translation>解析表头行失败</translation>
        </message>
        <message>
            <location filename="../src/PhylipFormat.cpp" line="224"/>
            <source>Unexpected end of data in Phylip file</source>
            <translation>Phylip 文件数据意外结束</translation>
        </message>
        <message>
            <location filename="../src/PhylipFormat.cpp" line="230"/>
            <location filename="../src/PhylipFormat.cpp" line="356"/>
            <source>Line with a name is too short %1</source>
            <translation>名称行过短 %1</translation>
        </message>
        <message>
            <location filename="../src/PhylipFormat.cpp" line="236"/>
            <source>Unexpected end of file</source>
            <translation>文件意外结束</translation>
        </message>
    </context>
    <context>
        <name>U2::PhylipInterleavedFormat</name>
        <message>
            <location filename="../src/PhylipFormat.cpp" line="252"/>
            <source>PHYLIP Interleaved</source>
            <translation>PHYLIP 交错</translation>
        </message>
    </context>
    <context>
        <name>U2::PhylipSequentialFormat</name>
        <message>
            <location filename="../src/PhylipFormat.cpp" line="139"/>
            <source>PHYLIP Sequential</source>
            <translation>PHYLIP 顺序</translation>
        </message>
    </context>
    <context>
        <name>U2::PlainTextFormat</name>
        <message>
            <location filename="../src/PlainTextFormat.cpp" line="37"/>
            <source>Plain text</source>
            <translation>纯文本</translation>
        </message>
        <message>
            <location filename="../src/PlainTextFormat.cpp" line="39"/>
            <source>A simple plain text file.</source>
            <translation>简单的纯文本文件。</translation>
        </message>
    </context>
    <context>
        <name>U2::RawDNASequenceFormat</name>
        <message>
            <location filename="../src/RawDNASequenceFormat.cpp" line="43"/>
            <source>Raw sequence</source>
            <translation>原始序列</translation>
        </message>
        <message>
            <location filename="../src/RawDNASequenceFormat.cpp" line="45"/>
            <source>Raw sequence file - a whole content of the file is treated either as a single/multiple nucleotide or peptide sequence(s). UGENE will remove all non-alphabetic chars from the result sequence. By default the characters in the file are considered a single sequence.</source>
            <translation>原始序列文件——文件全部内容被视为单个/多条核苷酸或肽序列。UGENE 将从结果序列中移除所有非字母字符。默认情况下，文件中的字符被视为单个序列。</translation>
        </message>
        <message>
            <location filename="../src/RawDNASequenceFormat.cpp" line="111"/>
            <source>Sequence is empty</source>
            <translation>序列为空</translation>
        </message>
    </context>
    <context>
        <name>U2::SAMFormat</name>
        <message>
            <location filename="../src/SAMFormat.cpp" line="82"/>
            <source>Field "%1" not matched pattern "%2", expected pattern "%3"</source>
            <translation>字段 "%1" 不匹配模式 "%2"，期望模式 "%3"</translation>
        </message>
        <message>
            <location filename="../src/SAMFormat.cpp" line="91"/>
            <source>SAM</source>
            <translation>SAM</translation>
        </message>
        <message>
            <location filename="../src/SAMFormat.cpp" line="92"/>
            <source>The Sequence Alignment/Map (SAM) format is a generic alignment format forstoring read alignments against reference sequence</source>
            <translation>序列比对/映射（SAM）格式是一种通用的比对格式，用于存储读段与参考序列的比对结果</translation>
        </message>
    </context>
    <context>
        <name>U2::SCFFormat</name>
        <message>
            <location filename="../src/SCFFormat.cpp" line="48"/>
            <source>SCF</source>
            <translation>SCF</translation>
        </message>
        <message>
            <location filename="../src/SCFFormat.cpp" line="49"/>
            <source>It is Standard Chromatogram Format</source>
            <translation>标准色谱图格式</translation>
        </message>
        <message>
            <location filename="../src/SCFFormat.cpp" line="67"/>
            <source>Failed to parse SCF file: %1</source>
            <translation>解析 SCF 文件失败：%1</translation>
        </message>
        <message>
            <location filename="../src/SCFFormat.cpp" line="1235"/>
            <source>Failed to load sequence from SCF file %1</source>
            <translation>无法从 SCF 文件 %1 加载序列</translation>
        </message>
    </context>
    <context>
        <name>U2::SnpeffInfoParser</name>
        <message>
            <location filename="../src/util/SnpeffInfoParser.cpp" line="47"/>
            <source>Can't parse the next INFO part: '%1'</source>
            <translation>无法解析下一个 INFO 部分：'%1'</translation>
        </message>
    </context>
    <context>
        <name>U2::StockholmFormat</name>
        <message>
            <location filename="../src/StockholmFormat.cpp" line="358"/>
            <source>Invalid file: empty sequence name</source>
            <translation>无效文件：序列名称为空</translation>
        </message>
        <message>
            <location filename="../src/StockholmFormat.cpp" line="359"/>
            <source>Invalid file: duplicate sequence names in one block: %1</source>
            <translation>无效文件：同一区块中存在重复的序列名称：%1</translation>
        </message>
        <message>
            <location filename="../src/StockholmFormat.cpp" line="363"/>
            <source>Invalid file: sequence names are not equal in blocks</source>
            <translation>无效文件：各区块中的序列名称不一致</translation>
        </message>
        <message>
            <location filename="../src/StockholmFormat.cpp" line="370"/>
            <source>Invalid file: sequences in block are not of equal size</source>
            <translation>无效文件：同一区块中的序列长度不一致</translation>
        </message>
        <message>
            <location filename="../src/StockholmFormat.cpp" line="523"/>
            <source>Stockholm</source>
            <translation>Stockholm</translation>
        </message>
        <message>
            <location filename="../src/StockholmFormat.cpp" line="524"/>
            <source>A multiple sequence alignments file format</source>
            <translation>多序列比对文件格式</translation>
        </message>
        <message>
            <location filename="../src/StockholmFormat.cpp" line="392"/>
            <source>invalid file: empty sequence alignment</source>
            <translation>无效文件：空序列比对</translation>
        </message>
        <message>
            <location filename="../src/StockholmFormat.cpp" line="395"/>
            <source>invalid file: unknown alphabet</source>
            <translation>无效文件：未知字符集</translation>
        </message>
    </context>
    <context>
        <name>U2::StreamSequenceReader</name>
        <message>
            <location filename="../src/StreamSequenceReader.cpp" line="92"/>
            <source>File %1 unsupported format.</source>
            <translation>文件 %1 格式不支持。</translation>
        </message>
        <message>
            <location filename="../src/StreamSequenceReader.cpp" line="110"/>
            <source>Unsupported file format or short reads list is empty</source>
            <translation>不支持的文件格式或短序列列表为空</translation>
        </message>
    </context>
    <context>
        <name>U2::SwissProtPlainTextFormat</name>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="63"/>
            <source>Swiss-Prot</source>
            <translation>Swiss-Prot</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="64"/>
            <source>SwissProt is a format of the UniProtKB/Swiss-prot database used for storing annotated protein sequence</source>
            <translation>Swiss-Prot 是 UniProtKB/Swiss-Prot 数据库的格式，用于存储带注释的蛋白质序列</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="105"/>
            <source>ID is not the first line</source>
            <translation>ID 不是第一行</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="112"/>
            <source>Error parsing ID line</source>
            <translation>解析 ID 行出错</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="122"/>
            <source>Error parsing ID line. Not found sequence length</source>
            <translation>解析 ID 行出错。未找到序列长度</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="239"/>
            <source>Reading sequence %1</source>
            <translation>正在读取序列 %1</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="258"/>
            <source>Error parsing sequence: unexpected empty line</source>
            <translation>解析序列出错：意外的空行</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="282"/>
            <source>Error reading sequence: memory allocation failed</source>
            <translation>读取序列出错：内存分配失败</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="297"/>
            <source>Sequence is truncated</source>
            <translation>序列被截断</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="304"/>
            <source>Reading annotations %1</source>
            <translation>正在读取注释 %1</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="311"/>
            <source>Invalid format of feature table</source>
            <translation>特征表格式无效</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="343"/>
            <source>The DT string doesn't contain date.</source>
            <translation>DT 字符串中不包含日期。</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="347"/>
            <source>The format of the date is unexpected.</source>
            <translation>日期格式不符合预期。</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="351"/>
            <source>Day is incorrect.</source>
            <translation>日期不正确。</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="354"/>
            <source>Mounth is incorrect.</source>
            <translation>月份不正确。</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="357"/>
            <source>Year is incorrect.</source>
            <translation>年份不正确。</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="398"/>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="485"/>
            <source>The annotation start position is unexpected.</source>
            <translation>注释起始位置不符合预期。</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="401"/>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="490"/>
            <source>The annotation end position is unexpected.</source>
            <translation>注释终止位置不符合预期。</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="473"/>
            <source>Unexpected annotation strings.</source>
            <translation>意外的注释字符串。</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="480"/>
            <source>The annotation name is empty.</source>
            <translation>注释名称为空。</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="503"/>
            <source>Annotation qualifier is corrupted</source>
            <translation>注释限定符已损坏</translation>
        </message>
        <message>
            <location filename="../src/SwissProtPlainTextFormat.cpp" line="515"/>
            <source>Unexpected qulifiers values.</source>
            <translation>意外的限定符值。</translation>
        </message>
    </context>
    <context>
        <name>U2::TabulatedFormatReader</name>
        <message>
            <location filename="../src/util/TabulatedFormatReader.cpp" line="35"/>
            <source>IO adapter is not opened</source>
            <translation>IO 适配器未打开</translation>
        </message>
    </context>
    <context>
        <name>U2::TextDocumentFormat</name>
        <message>
            <location filename="../src/TextDocumentFormat.cpp" line="116"/>
            <source>The document format does not support streaming reading mode: %1</source>
            <translation>该文档格式不支持流式读取模式：%1</translation>
        </message>
        <message>
            <location filename="../src/TextDocumentFormat.cpp" line="127"/>
            <source>The document format does not support writing of documents: %1</source>
            <translation>该文档格式不支持写入文档：%1</translation>
        </message>
        <message>
            <location filename="../src/TextDocumentFormat.cpp" line="136"/>
            <source>The document format does not support writing of documents in streaming mode: %1</source>
            <translation>该文档格式不支持流式写入文档：%1</translation>
        </message>
    </context>
    <context>
        <name>U2::U2DbiL10n</name>
        <message>
            <source>CIGAR spans %1 reference bases for read '%2', but its stored length is %3.</source>
            <translation>读段“%2”的 CIGAR 跨越 %1 个参考碱基，但存储长度为 %3。</translation>
        </message>
        <message>
            <source>Coverage position is outside the CIGAR span for read '%1'.</source>
            <translation>覆盖度位置超出读段“%1”的 CIGAR 范围。</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/assembly/MultiTableAssemblyAdapter.cpp" line="125"/>
            <source>Failed to detect assembly storage format: %1</source>
            <translation>无法检测组装存储格式：%1</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/assembly/MultiTableAssemblyAdapter.cpp" line="149"/>
            <location filename="../src/sqlite_dbi/assembly/MultiTableAssemblyAdapter.cpp" line="153"/>
            <location filename="../src/sqlite_dbi/assembly/MultiTableAssemblyAdapter.cpp" line="158"/>
            <source>Failed to parse packed row range info %1</source>
            <translation>解析压缩行范围信息失败 %1</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteAssemblyDbi.cpp" line="80"/>
            <source>There is no assembly object with the specified id.</source>
            <translation>不存在具有指定 ID 的组装对象。</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteAssemblyDbi.cpp" line="93"/>
            <source>Unsupported reads storage type: %1</source>
            <translation>不支持的 reads 存储类型：%1</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteAssemblyDbi.cpp" line="359"/>
            <source>Packing method is not supported: %1</source>
            <translation>不支持的压缩方法：%1</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteAssemblyDbi.cpp" line="443"/>
            <source>Packed data are empty!</source>
            <translation>压缩数据为空！</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteAssemblyDbi.cpp" line="450"/>
            <source>Packing method prefix is not supported: %1</source>
            <translation>不支持的压缩方法前缀：%1</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteAssemblyDbi.cpp" line="458"/>
            <source>Data are corrupted, no name end marker found: %1</source>
            <translation>数据已损坏，未找到名称结束标记：%1</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteAssemblyDbi.cpp" line="467"/>
            <source>Data are corrupted, no sequence end marker found: %1</source>
            <translation>数据已损坏，未找到序列结束标记：%1</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteAssemblyDbi.cpp" line="476"/>
            <source>Data are corrupted, no CIGAR end marker found: %1</source>
            <translation>数据已损坏，未找到 CIGAR 结束标记：%1</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteAssemblyDbi.cpp" line="495"/>
            <source>Data are corrupted, no rnext end marker found: %1</source>
            <translation>数据已损坏，未找到 rnext 结束标记：%1</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteAssemblyDbi.cpp" line="510"/>
            <source>Can not convert pnext to a number: %1</source>
            <translation>无法将 pnext 转换为数字：%1</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteDbi.cpp" line="227"/>
            <source>Error checking SQLite database: %1!</source>
            <translation>检查 SQLite 数据库出错：%1！</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteDbi.cpp" line="240"/>
            <source>Error creating table: %1, error: %2</source>
            <translation>创建表出错：%1，错误：%2</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteDbi.cpp" line="278"/>
            <source>Not a %1 SQLite database: %2</source>
            <translation>不是 %1 SQLite 数据库：%2</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteDbi.cpp" line="343"/>
            <source>Database is already opened!</source>
            <translation>数据库已打开！</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteDbi.cpp" line="347"/>
            <source>Illegal database state: %1</source>
            <translation>非法数据库状态：%1</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteDbi.cpp" line="353"/>
            <source>URL is not specified</source>
            <translation>未指定 URL</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteDbi.cpp" line="284"/>
            <source>The file was created with a newer version of UGENE. Current version: %1, minimum version required by database: %2. File: %3.</source>
            <translation>该文件由更新版本的 UGENE 创建。当前版本：%1，数据库所需最低版本：%2。文件：%3。</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteDbi.cpp" line="367"/>
            <source>Error opening SQLite database: '%1'. Error: %2</source>
            <translation>打开 SQLite 数据库出错：'%1'。错误：%2</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteDbi.cpp" line="421"/>
            <source>Database is already closed!</source>
            <translation>数据库已关闭！</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteDbi.cpp" line="425"/>
            <source>Illegal database state %1!</source>
            <translation>非法数据库状态 %1！</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteDbi.cpp" line="431"/>
            <source>Can't synchronize database state</source>
            <translation>无法同步数据库状态</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteDbi.cpp" line="450"/>
            <source>Failed to close database: %1, err: %2</source>
            <translation>关闭数据库失败：%1，错误：%2</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteFeatureDbi.cpp" line="146"/>
            <source>Annotation table object not found.</source>
            <translation>未找到注释表对象。</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteModDbi.cpp" line="147"/>
            <source>An object single modification step not found!</source>
            <translation>未找到对象单项修改步骤！</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteMsaDbi.cpp" line="391"/>
            <source>Msa object not found</source>
            <translation>未找到 MSA 对象</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteMsaDbi.cpp" line="526"/>
            <location filename="../src/sqlite_dbi/SQLiteMsaDbi.cpp" line="541"/>
            <location filename="../src/sqlite_dbi/SQLiteMsaDbi.cpp" line="710"/>
            <source>Msa object not found!</source>
            <translation>未找到 MSA 对象！</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteMsaDbi.cpp" line="616"/>
            <location filename="../src/sqlite_dbi/SQLiteMsaDbi.cpp" line="764"/>
            <location filename="../src/sqlite_dbi/SQLiteMsaDbi.cpp" line="801"/>
            <source>Msa row not found!</source>
            <translation>未找到 MSA 行！</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteMsaDbi.cpp" line="1251"/>
            <location filename="../src/sqlite_dbi/SQLiteMsaDbi.cpp" line="1261"/>
            <source>An error occurred during updating an msa length</source>
            <translation>更新 MSA 长度时发生错误</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteObjectDbi.cpp" line="279"/>
            <source>Not an object! Id: %1, type: %2</source>
            <translation>不是对象！ID：%1，类型：%2</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteObjectDbi.cpp" line="303"/>
            <source>Unknown object type! Id: %1, type: %2</source>
            <translation>未知对象类型！ID：%1，类型：%2</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteObjectDbi.cpp" line="617"/>
            <source>Can't undo an operation for the object!</source>
            <translation>无法撤销该对象的操作！</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteObjectDbi.cpp" line="700"/>
            <source>Can't redo an operation for the object!</source>
            <translation>无法重做该对象的操作！</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteObjectDbi.cpp" line="870"/>
            <source>Object not found!</source>
            <translation>未找到对象！</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteObjectDbi.cpp" line="932"/>
            <location filename="../src/sqlite_dbi/SQLiteObjectDbi.cpp" line="945"/>
            <source>Object not found.</source>
            <translation>未找到对象。</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteObjectDbi.cpp" line="982"/>
            <source>Folder not found: %1</source>
            <translation>未找到文件夹：%1</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteSequenceDbi.cpp" line="74"/>
            <source>Sequence object not found.</source>
            <translation>未找到序列对象。</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteVariantDbi.cpp" line="103"/>
            <location filename="../src/sqlite_dbi/SQLiteVariantDbi.cpp" line="136"/>
            <source>Sequence name is not set!</source>
            <translation>序列名称未设置！</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteUdrDbi.cpp" line="56"/>
            <location filename="../src/sqlite_dbi/SQLiteUdrDbi.cpp" line="67"/>
            <source>An error occurred during updating UDR</source>
            <translation>更新 UDR 时发生错误</translation>
        </message>
        <message>
            <location filename="../src/sqlite_dbi/SQLiteAttributeDbi.cpp" line="237"/>
            <source>Unsupported attribute type: %1</source>
            <translation>不支持的属性类型：%1</translation>
        </message>
    </context>
    <context>
        <name>U2::VectorNtiSequenceFormat</name>
        <message>
            <location filename="../src/VectorNtiSequenceFormat.cpp" line="44"/>
            <source>Vector NTI sequence</source>
            <translation>Vector NTI 序列</translation>
        </message>
        <message>
            <location filename="../src/VectorNtiSequenceFormat.cpp" line="45"/>
            <source>Vector NTI sequence format is a rich format based on NCBI GenBank format for storing sequences and associated annotations</source>
            <translation>Vector NTI 序列格式是一种基于 NCBI GenBank 格式的高级格式，用于存储序列及相关注释</translation>
        </message>
        <message>
            <location filename="../src/VectorNtiSequenceFormat.cpp" line="296"/>
            <location filename="../src/VectorNtiSequenceFormat.cpp" line="310"/>
            <location filename="../src/VectorNtiSequenceFormat.cpp" line="314"/>
            <location filename="../src/VectorNtiSequenceFormat.cpp" line="319"/>
            <location filename="../src/VectorNtiSequenceFormat.cpp" line="325"/>
            <source>Error writing document</source>
            <translation>写入文档时发生错误</translation>
        </message>
    </context>
</TS>
