<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="zh_CN">
    <context>
        <name>Primer3Dialog</name>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Main</source>
            <translation>主</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Targets</source>
            <translation>靶点</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;A list of product size ranges, for example:&lt;/p&gt;&lt;p&gt;&lt;span style="font-weight:600;"&gt; 150-250 100-300 301-400 &lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 first tries to pick primers in the first range. If that is not possible, it goes to the next range and tries again. It continues in this way until it has either picked all necessary primers or until there are no more ranges. For technical reasons this option makes much lighter computational demands than the Product Size option.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;产物大小范围列表，例如：&lt;/p&gt;&lt;p&gt;&lt;span style="font-weight:600;"&gt; 150-250 100-300 301-400 &lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 会先尝试在第一个范围内选择引物。如果不可行，则转到下一个范围再次尝试。以此类推，直到选出所有必需引物或没有更多范围为止。由于技术原因，此选项比产物大小选项的计算量小得多。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;This selection indicates what mispriming library (if any) Primer3 should use to screen for interspersed repeats or for other sequence to avoid as a location for primers.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;此选项指定 Primer3 应使用哪个误引序列库（如有）来筛查散在重复序列或其他应作为引物位点避开的序列。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The maximum number of primer pairs to return.&lt;/p&gt;&lt;p&gt;Primer pairs returned are sorted by their &amp;quot;quality&amp;quot;, in other words by the value of the objective function (where a lower number indicates a better primer pair).&lt;/p&gt;&lt;p&gt;Caution: setting this parameter to a large value will increase running time.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;返回的引物对的最大数量。&lt;/p&gt;&lt;p&gt;返回的引物对按其&amp;quot;质量&amp;quot;排序，即按目标函数的值排序（数值越低表示引物对越好）。&lt;/p&gt;&lt;p&gt;注意：将此参数设置为较大值会增加运行时间。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The maximum stability for the last five 3' bases of a left or right primer.&lt;/p&gt;&lt;p&gt;Bigger numbers mean more stable 3' ends. The value is the maximum delta G (kcal/mol) for duplex disruption for the five 3' bases as calculated using the Nearest-Neighbor parameter values specified by the option of 'Table of thermodynamic parameters'.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;左侧或右侧引物末端五个 3' 碱基的最大稳定性。&lt;/p&gt;&lt;p&gt;数值越大表示 3' 末端越稳定。该值为五个 3' 碱基双链解链的最大 ΔG（kcal/mol），使用「热力学参数表」选项中指定的近邻参数值计算得出。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The maximum allowed weighted similarity with any sequence in Mispriming Library.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;与误引序列库中任意序列的最大允许加权相似性。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The maximum allowed sum of similarities of a primer pair (one similarity for each primer) with any single sequence in Mispriming Library. &lt;/p&gt;&lt;p&gt;Library sequence weights are not used in computing the sum of similarities.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;引物对（每条引物各一个相似性值）与误引序列库中任意单一序列的相似性总和的最大允许值。 &lt;/p&gt;&lt;p&gt;计算相似性总和时不使用序列库权重。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Pick left primer</source>
            <translation>选择左侧引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>or use left primer below</source>
            <translation>或使用下方左侧引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>General Settings</source>
            <translation>常规设置</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;This section covers such settings as primer size, temperature, GC and other general settings.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;此部分涵盖引物长度、温度、GC 含量等常规设置。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Min</source>
            <translation>最小</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Opt</source>
            <translation>最优</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Max</source>
            <translation>最大</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Primer Tm</source>
            <translation>引物 Tm</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Minimum, Optimum, and Maximum lengths (in bases) of a primer oligo.&lt;/p&gt;&lt;p&gt;Primer3 will not pick primers shorter than Min or longer than Max, and with default arguments will attempt to pick primers close with size close to Opt.&lt;/p&gt;&lt;p&gt;Min cannot be smaller than 1. Max cannot be larger than 36. (This limit is governed by maximum oligo size for which melting-temperature calculations are valid.)&lt;/p&gt;&lt;p&gt;Min cannot be greater than Max.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;引物寡核苷酸的最小、最优和最大长度（碱基数）。&lt;/p&gt;&lt;p&gt;Primer3 不会选择短于最小值或长于最大值的引物，在默认参数下会尝试选择长度接近最优值的引物。&lt;/p&gt;&lt;p&gt;最小值不能小于 1。最大值不能大于 36。（此限制由熔解温度计算有效的最大寡核苷酸长度决定。）&lt;/p&gt;&lt;p&gt;最小值不能大于最大值。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Minimum, Optimum, and Maximum melting temperatures (Celsius) for a primer oligo.&lt;/p&gt;&lt;p&gt;Primer3 will not pick oligos with temperatures smaller than Min or larger than Max, and with default conditions will try to pick primers with melting temperatures close to Opt.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;引物寡核苷酸的最小、最优和最大熔解温度（摄氏度）。&lt;/p&gt;&lt;p&gt;Primer3 不会选择温度低于最小值或高于最大值的寡核苷酸，在默认条件下会尝试选择熔解温度接近最优值的引物。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Minimum, Optimum, and Maximum percentage of Gs and Cs in any primer or oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;
</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;任何引物或寡核苷酸中 G 和 C 的最小、最优和最大百分比。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;
</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Minimum, Optimum, and Maximum percentage of Gs and Cs in any primer or oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;任何引物或寡核苷酸中 G 和 C 的最小、最优和最大百分比。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The minimum, optimum, and maximum melting temperature of the amplicon.&lt;/p&gt;&lt;p&gt;Primer3 will not pick a product with melting temperature less than min or greater than max. If Opt is supplied and the Penalty Weights for Product Size are non-0 Primer3 will attempt to pick an amplicon with melting temperature close to Opt.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;扩增产物的最小、最优和最大熔解温度。&lt;/p&gt;&lt;p&gt;Primer3 不会选择熔解温度低于最小值或高于最大值的产物。如果提供了最优值且产物大小罚分权重不为 0，Primer3 将尝试选择熔解温度接近最优值的扩增产物。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Maximum acceptable (unsigned) difference between the melting temperatures of the left and right primers.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;左右引物熔解温度之间可接受的最大（无符号）差值。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Table of thermodynamic parameters</source>
            <translation>热力学参数表</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Primers</source>
            <translation>引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Primer Pairs</source>
            <translation>引物对</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Max base pairs in dimer</source>
            <translation>二聚体最大碱基对数</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;This section allows one to set output annotations' settings.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;此部分可设置输出注释的相关参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Breslauer et. al 1986</source>
            <translation>Breslauer et. al 1986</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>SantaLucia 1998</source>
            <translation>SantaLucia 1998</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Primer Designer</source>
            <translation>引物设计器</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Mispriming/Repeat library</source>
            <translation>误引/重复序列库</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Number to return</source>
            <translation>返回数量</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Max template mispriming</source>
            <translation>模板最大误引值</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Pair max template mispriming</source>
            <translation>引物对模板最大误引值</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>or use oligo below</source>
            <translation>或使用下方寡核苷酸</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Pick right primer</source>
            <translation>选择右侧引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>or use right primer below (5' to 3' on opposite strand)</source>
            <translation>或使用下方右侧引物（5' 至 3'，位于反链）</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Primer size</source>
            <translation>引物长度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Product Tm</source>
            <translation>产物 Tm</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Primer GC%</source>
            <translation>引物 GC%</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Max Tm difference</source>
            <translation>最大 Tm 差值</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Inside target penalty</source>
            <translation>目标区内罚分</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Outside target penalty</source>
            <translation>目标区外罚分</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Max poly-X</source>
            <translation>最大 poly-X</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>CG clamp</source>
            <translation>CG 钳制</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Specifies the salt correction formula for the melting temperature calculation.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;指定融解温度计算的盐浓度校正公式。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Show debugging info</source>
            <translation>显示调试信息</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of Primer Size for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部寡核苷酸对应的引物长度参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of Primer Tm for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部寡核苷酸对应的引物 Tm 参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of primer GC% for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部寡核苷酸对应的引物 GC% 参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of Primer GC% for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部寡核苷酸对应的引物 GC% 参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>RT-PCR</source>
            <translation>逆转录 PCR</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Design primers for RT-PCR analysis</source>
            <translation>设计 RT-PCR 引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Exon annotation name:</source>
            <translation>外显子注释名称：</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>exon</source>
            <translation>外显子</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Minimum exon junction overlap size</source>
            <translation>最小外显子连接重叠</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Exon range:</source>
            <translation>外显子范围：</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Max number of pairs to query:</source>
            <translation>最大查询引物对数：</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Min sequence quality:</source>
            <translation>最低序列质量：</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;
   &lt;head/&gt;
   &lt;body&gt;
      &lt;p&gt;Specifies the Primer3 parameters set. Following presets are available:&lt;/p&gt;
      &lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;Default&lt;/span&gt;&lt;/p&gt;
      &lt;p&gt;Primer3 default parameters.&lt;/p&gt;
      &lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;Recombinase Polymerase Amplification&lt;/span&gt;&lt;/p&gt;
      &lt;p&gt;Preset with weaker temperature bounds, longer primer and product lengths. Also, this parameter enables "Check complementary" by default (see the "Posterior Actions" tab).&lt;/p&gt;
   &lt;/body&gt;
&lt;/html&gt;</source>
            <translation>&lt;html&gt;
   &lt;head/&gt;
   &lt;body&gt;
      &lt;p&gt;指定 Primer3 参数集。可用预设如下：&lt;/p&gt;
      &lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;默认&lt;/span&gt;&lt;/p&gt;
      &lt;p&gt;Primer3 默认参数。&lt;/p&gt;
      &lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;重组酶聚合酶扩增&lt;/span&gt;&lt;/p&gt;
      &lt;p&gt;温度范围更宽、引物和产物长度更长的预设。此外，该参数默认启用"检查互补性"（参见"后置操作"标签页）。&lt;/p&gt;
   &lt;/body&gt;
&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Min 3' sequence quality:</source>
            <translation>最低 3' 序列质量：</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Sequence quality range min:</source>
            <translation>序列质量范围最小值：</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Sequence quality range max:</source>
            <translation>序列质量范围最大值：</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;This number of found primer pairs wil bel queried to check if they fulfill the requirements for RTPCR.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;将查询此数量的引物对，以检查其是否满足 RT-PCR 要求。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Posterior Actions</source>
            <translation>后置操作</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;In this section user can define actions for primers when Primer3 calculation is already finished - for example, check if result primer pairs self- and hetero-dimers are good enough.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;在此区域中，用户可定义 Primer3 计算完成后针对引物的操作，例如检查引物对的自/异源二聚体是否满足要求。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Check self- and hetero-dimers of primer pairs and filter pairs with inappropriate parameters</source>
            <translation>检查引物对自/异源二聚体并筛选参数不当的引物对</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Check complementary</source>
            <translation>检查互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Maximum persantage of G/C base pairs</source>
            <translation>G/C 碱基对最大占比</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source> bp</source>
            <translation> bp</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Max dimer GC-content</source>
            <translation>二聚体最大 GC 含量</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source> %</source>
            <translation> %</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Save primer report in CSV file format</source>
            <translation>以 CSV 格式保存引物报告</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Generate CSV report</source>
            <translation>生成 CSV 报告</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>...</source>
            <translation>…</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Help</source>
            <translation>帮助</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Close</source>
            <translation>关闭</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Save settings</source>
            <translation>保存设置</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Load settings</source>
            <translation>加载设置</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Reset form</source>
            <translation>重置表单</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Pick primers</source>
            <translation>选取引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Specifies details of melting temperature calculation.&lt;/p&gt;&lt;p&gt;First method uses the table of thermodynamic parameters from the paper [Breslauer KJ, et. al (1986), Proc Natl Acad Sci 83:4746-50 http://dx.doi.org/10.1073/pnas.83.11.3746]&lt;/p&gt;&lt;p&gt;Second method (recommended) was suggested in the paper [SantaLucia JR (1998), Proc Natl Acad Sci 95:1460-65 http://dx.doi.org/10.1073/pnas.95.4.1460].&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;指定熔解温度计算的详细信息。&lt;/p&gt;&lt;p&gt;第一种方法使用论文中的热力学参数表 [Breslauer KJ, et. al (1986), Proc Natl Acad Sci 83:4746-50 http://dx.doi.org/10.1073/pnas.83.11.3746]&lt;/p&gt;&lt;p&gt;第二种方法（推荐）出自论文 [SantaLucia JR (1998), Proc Natl Acad Sci 95:1460-65 http://dx.doi.org/10.1073/pnas.95.4.1460]。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Salt correction formula</source>
            <translation>盐浓度校正公式</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Schildkraut and Lifson 1965</source>
            <translation>Schildkraut and Lifson 1965</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Owczarzy et. 2004</source>
            <translation>Owczarzy et. 2004</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Concentration of dNTPs</source>
            <translation>dNTP 浓度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Maximum number of unknown bases (N) allowable in any primer.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;任何引物中允许的最大未知碱基（N）数量。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The maximum allowable length of a mononucleotide repeat, for example AAAAAA.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;单核苷酸重复的最大允许长度，例如 AAAAAA。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;This parameter is the index of the first base in the input sequence.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;此参数为输入序列中第一个碱基的索引。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Require the specified number of consecutive Gs and Cs at the 3' end of both the left and right primer.&lt;/p&gt;&lt;p&gt;This parameter has no effect on the internal oligo if one is requested.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;要求在左右引物的 3' 末端具有指定数量的连续 G 和 C。&lt;/p&gt;&lt;p&gt;此参数对内部寡核苷酸（如请求选取）无影响。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The millimolar (mM) concentration of monovalent salt cations (usually KCl) in the PCR.&lt;/p&gt;&lt;p&gt;Primer3 uses this argument to calculate oligo and primer melting temperatures.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;PCR 中一价盐阳离子（通常为 KCl）的毫摩尔（mM）浓度。&lt;/p&gt;&lt;p&gt;Primer3 使用此参数计算寡核苷酸和引物的熔解温度。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The millimolar concentration of divalent salt cations (usually MgCl^(2+)) in the PCR.&lt;/p&gt;&lt;p&gt;Primer3 converts concentration of divalent cations to concentration of monovalent cations using following formula:&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:600;"&gt;[Monovalent cations] = [Monovalent cations] + 120*(([divalent cations] - [dNTP])^0.5)&lt;/span&gt;&lt;/p&gt;&lt;p&gt;In addition, if the specified concentration of dNTPs is larger than the concentration of divalent cations then the effect of the divalent cations is not considered.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;PCR 中二价盐阳离子（通常为 MgCl^(2+)）的毫摩尔浓度。&lt;/p&gt;&lt;p&gt;Primer3 使用以下公式将二价阳离子浓度转换为一价阳离子浓度：&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:600;"&gt;[一价阳离子] = [一价阳离子] + 120*(([二价阳离子] - [dNTP])^0.5)&lt;/span&gt;&lt;/p&gt;&lt;p&gt;此外，若指定的 dNTP 浓度大于二价阳离子浓度，则不考虑二价阳离子的影响。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The millimolar concentration of the sum of all deoxyribonucleotide triphosphates.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;所有脱氧核糖核苷三磷酸（dNTP）总量的毫摩尔浓度。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;A value to use as nanomolar (nM) concentration of each annealing oligo over the course the PCR.&lt;/p&gt;&lt;p&gt;Primer3 uses this argument to esimate oligo melting temperatures.&lt;/p&gt;&lt;p&gt;The default (50nM) works well with the standard protocol used at the Whitehead/MIT Center for Genome Research --0.5 microliters of 20 micromolar concentration for each primer in a 20 microliter reaction with 10 nanograms template, 0.025 units/microliter Taq polymerase in 0.1 mM each dNTP, 1.5mM MgCl2, 50mM KCl, 10mM Tris-HCL (pH 9.3) using 35 cycles with an annealing temperature of 56 degrees Celsius.&lt;/p&gt;&lt;p&gt;The value of this parameter is less than the actual concentration of oligos in the initial reaction mix because  it is the concentration of annealing oligos, which in turn depends on the amount of template (including PCR product) in a given cycle. This concentration increases a great deal during a PCR; fortunately PCR seems quite robust for a variety of oligo melting temperatures.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;PCR 过程中每条退火寡核苷酸的纳摩尔（nM）浓度值。&lt;/p&gt;&lt;p&gt;Primer3 使用此参数估算寡核苷酸的熔解温度。&lt;/p&gt;&lt;p&gt;默认值（50nM）适用于 Whitehead/MIT 基因组研究中心的标准方案——在 20 微升反应体系中使用 0.5 微升 20 微摩尔浓度的每种引物，10 纳克模板，0.025 单位/微升 Taq 聚合酶，0.1 mM 各 dNTP，1.5mM MgCl2，50mM KCl，10mM Tris-HCL（pH 9.3），35 个循环，退火温度 56 摄氏度。&lt;/p&gt;&lt;p&gt;此参数的值小于初始反应混合物中寡核苷酸的实际浓度，因为它是退火寡核苷酸的浓度，该浓度取决于特定循环中模板（含 PCR 产物）的量。PCR 过程中此浓度会大幅增加；幸运的是，PCR 对各种寡核苷酸熔解温度都相当稳健。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Lowercase masking</source>
            <translation>小写字母屏蔽</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo</source>
            <translation>内部寡核苷酸</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Parameters governing choice of internal oligos are analogous to the parameters governing choice of primer pairs.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部寡核苷酸的选取参数与引物对的选取参数类似。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Min:</source>
            <translation>最小：</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Opt:</source>
            <translation>最优：</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Max:</source>
            <translation>最大：</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Max #Ns</source>
            <translation>最大 N 数</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Penalty Weights</source>
            <translation>罚分权重</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Tm</source>
            <translation>Tm</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Size  </source>
            <translation>长度  </translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>GC%</source>
            <translation>GC%</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Lt:</source>
            <translation>小于：</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Gt:</source>
            <translation>大于：</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>#N's</source>
            <translation>N 数</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Sequence quality</source>
            <translation>序列质量</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>End sequence quality</source>
            <translation>末端序列质量</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Position penalty</source>
            <translation>位置罚分</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>End stability</source>
            <translation>末端稳定性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Product size</source>
            <translation>产物大小</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>mRNA sequence</source>
            <translation>mRNA 序列</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>At 5' side (bp):</source>
            <translation>5' 端（bp）：</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>At 3'side (bp)</source>
            <translation>3' 端（bp）</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Primer product must span at least one intron on the corresponding genomic DNA</source>
            <translation>引物产物必须跨越相应基因组 DNA 上至少一个内含子</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Sequence Quality</source>
            <translation>序列质量</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Select the Task for primer selection</source>
            <translation>选择引物选取任务</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;This tag tells Primer3 what task to perform. Legal values are:&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;generic&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Design a primer pair (the classic Primer3 task) if the &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_LEFT_PRIMER=1&lt;/span&gt;, and &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_RIGHT_PRIMER=1&lt;/span&gt;. In addition, pick an internal hybridization oligo if &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_INTERNAL_OLIGO=1&lt;/span&gt;.&lt;/p&gt;&lt;p&gt;NOTE: If &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_LEFT_PRIMER=1&lt;/span&gt;, &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_RIGHT_PRIMER=0&lt;/span&gt; and &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_INTERNAL_OLIGO=1&lt;/span&gt;, then behaves similarly to &lt;span style=" font-weight:700;"&gt;PRIMER_TASK=pick_primer_list&lt;/span&gt;.&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;check_primers&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 only checks the primers provided in &lt;span style=" font-weight:700;"&gt;SEQUENCE_PRIMER&lt;/span&gt;, &lt;span style=" font-weight:700;"&gt;SEQUENCE_INTERNAL_OLIGO&lt;/span&gt; and &lt;span style=" font-weight:700;"&gt;SEQUENCE_PRIMER_REVCOMP&lt;/span&gt;. It is the only task that does not require a sequence. However, if &lt;span style=" font-weight:700;"&gt;SEQUENCE_TEMPLATE&lt;/span&gt; is provided, it is used.&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;pick_primer_list&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Pick all primers in &lt;span style=" font-weight:700;"&gt;SEQUENCE_TEMPLATE&lt;/span&gt; (possibly limited by &lt;span style=" font-weight:700;"&gt;SEQUENCE_INCLUDED_REGION&lt;/span&gt;, &lt;span style=" font-weight:700;"&gt;SEQUENCE_EXCLUDED_REGION&lt;/span&gt;, &lt;span style=" font-weight:700;"&gt;SEQUENCE_PRIMER_PAIR_OK_REGION_LIST&lt;/span&gt;, etc.). Returns the primers sorted by quality starting with the best primers. If &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_LEFT_PRIMER&lt;/span&gt; and &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_RIGHT_PRIMER&lt;/span&gt; is selected Primer3 does not to pick primer pairs but generates independent lists of left primers, right primers, and, if requested, internal oligos.&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;pick_sequencing_primers&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Pick primers suited to sequence a region. &lt;span style=" font-weight:700;"&gt;SEQUENCE_TARGET&lt;/span&gt; can be used to indicate several targets. The position of each primer is calculated for optimal sequencing results.&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;pick_cloning_primers&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Pick primers suited to clone a gene were the start nucleotide and the end nucleotide of the PCR fragment must be fixed, for example to clone an ORF. &lt;span style=" font-weight:700;"&gt;SEQUENCE_INCLUDED_REGION&lt;/span&gt; must be used to indicate the first and the last nucleotide. Due to these limitations Primer3 can only vary the length of the primers. Set &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_ANYWAY=1&lt;/span&gt; to obtain primers even if they violate specific constraints.&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;pick_discriminative_primers&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Pick primers suited to select primers which bind with their end at a specific position. This can be used to force the end of a primer to a polymorphic site, with the goal of discriminating between sequence variants. &lt;span style=" font-weight:700;"&gt;SEQUENCE_TARGET&lt;/span&gt; must be used to provide a single target indicating the last nucleotide of the left (nucleotide before the first nucleotide of the target) and the right primer (nucleotide following the target). The primers border the &lt;span style=" font-weight:700;"&gt;SEQUENCE_TARGET&lt;/span&gt;. Due to these limitations Primer3 can only vary the length of the primers. Set &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_ANYWAY=1&lt;/span&gt; to obtain primers even if they violate specific constraints.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;此标签指定 Primer3 执行的任务。合法值为：&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;generic&lt;/span&gt;&lt;/p&gt;&lt;p&gt;若设置 &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_LEFT_PRIMER=1&lt;/span&gt; 且 &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_RIGHT_PRIMER=1&lt;/span&gt;，则设计一对引物（Primer3 的经典任务）。此外，若设置 &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_INTERNAL_OLIGO=1&lt;/span&gt;，则选取内部杂交寡核苷酸。&lt;/p&gt;&lt;p&gt;注意：若 &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_LEFT_PRIMER=1&lt;/span&gt;、&lt;span style=" font-weight:700;"&gt;PRIMER_PICK_RIGHT_PRIMER=0&lt;/span&gt; 且 &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_INTERNAL_OLIGO=1&lt;/span&gt;，则行为类似于 &lt;span style=" font-weight:700;"&gt;PRIMER_TASK=pick_primer_list&lt;/span&gt;。&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;check_primers&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 仅检查 &lt;span style=" font-weight:700;"&gt;SEQUENCE_PRIMER&lt;/span&gt;、&lt;span style=" font-weight:700;"&gt;SEQUENCE_INTERNAL_OLIGO&lt;/span&gt; 和 &lt;span style=" font-weight:700;"&gt;SEQUENCE_PRIMER_REVCOMP&lt;/span&gt; 中提供的引物。这是唯一不需要序列的任务。但若提供了 &lt;span style=" font-weight:700;"&gt;SEQUENCE_TEMPLATE&lt;/span&gt;，则会使用它。&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;pick_primer_list&lt;/span&gt;&lt;/p&gt;&lt;p&gt;选取 &lt;span style=" font-weight:700;"&gt;SEQUENCE_TEMPLATE&lt;/span&gt; 中的所有引物（可能受 &lt;span style=" font-weight:700;"&gt;SEQUENCE_INCLUDED_REGION&lt;/span&gt;、&lt;span style=" font-weight:700;"&gt;SEQUENCE_EXCLUDED_REGION&lt;/span&gt;、&lt;span style=" font-weight:700;"&gt;SEQUENCE_PRIMER_PAIR_OK_REGION_LIST&lt;/span&gt; 等限制）。返回按质量排序的引物，最优引物排在最前。若选中 &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_LEFT_PRIMER&lt;/span&gt; 和 &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_RIGHT_PRIMER&lt;/span&gt;，Primer3 不选取引物对，而是分别生成左引物、右引物以及（如请求）内部寡核苷酸的独立列表。&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;pick_sequencing_primers&lt;/span&gt;&lt;/p&gt;&lt;p&gt;选取适合测序某区域的引物。&lt;span style=" font-weight:700;"&gt;SEQUENCE_TARGET&lt;/span&gt; 可用于指定多个靶标。每条引物的位置按最优测序结果计算。&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;pick_cloning_primers&lt;/span&gt;&lt;/p&gt;&lt;p&gt;选取适合克隆基因的引物，其中 PCR 片段的起始核苷酸和终止核苷酸必须固定，例如克隆 ORF。&lt;span style=" font-weight:700;"&gt;SEQUENCE_INCLUDED_REGION&lt;/span&gt; 必须用于指定第一个和最后一个核苷酸。受此限制，Primer3 只能改变引物长度。设置 &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_ANYWAY=1&lt;/span&gt; 可在引物违反特定约束时仍获取引物。&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;pick_discriminative_primers&lt;/span&gt;&lt;/p&gt;&lt;p&gt;选取末端结合在特定位置的引物。可用于将引物末端强制定位到多态位点，以区分序列变异体。&lt;span style=" font-weight:700;"&gt;SEQUENCE_TARGET&lt;/span&gt; 必须用于提供单个靶标，指示左引物（靶标第一个核苷酸前的核苷酸）和右引物（靶标后一个核苷酸）的最后一个核苷酸。引物位于 &lt;span style=" font-weight:700;"&gt;SEQUENCE_TARGET&lt;/span&gt; 两侧。受此限制，Primer3 只能改变引物长度。设置 &lt;span style=" font-weight:700;"&gt;PRIMER_PICK_ANYWAY=1&lt;/span&gt; 可在引物违反特定约束时仍获取引物。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="92"/>
            <source>generic</source>
            <translation>通用</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="93"/>
            <source>pick_sequencing_primers</source>
            <translation>选择测序引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="94"/>
            <source>pick_primer_list</source>
            <translation>选择引物列表</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="95"/>
            <source>check_primers</source>
            <translation>检查引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="96"/>
            <source>pick_cloning_primers</source>
            <translation>选择克隆引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="97"/>
            <source>pick_discriminative_primers</source>
            <translation>选择鉴别引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>5' Overhang:</source>
            <translation>5' 突出端：</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The provided sequence is added to the 5' end of the left primer.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;提供的序列将添加到左侧引物的 5' 端。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The provided sequence is added to the 5' end of the right primer. It is reverse complementary to the template sequence.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;提供的序列将添加到右侧引物的 5' 端。它是模板序列的反向互补序列。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Overlap Junction List</source>
            <translation>重叠连接列表</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Excluded Regions</source>
            <translation>排除区域</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Pair OK Region List</source>
            <translation>可用区域列表</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Included region</source>
            <translation>包含区域</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Start Codon Position</source>
            <translation>起始密码子位置</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Start Codon Sequence</source>
            <translation>起始密码子序列</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Force Left Primer Start</source>
            <translation>强制左引物起始</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Force Left Primer End</source>
            <translation>强制左引物终止</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Five Matches on Primer's 5'</source>
            <translation>引物 5' 五碱基匹配</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Five Matches on Internal Oligo's  5'</source>
            <translation>内部寡核苷酸 5' 五碱基匹配</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;If one or more Targets is specified then a legal primer pair must flank at least one of them. A Target might be a simple sequence repeat site (for example a CA repeat) or a single-base-pair polymorphism. The value should be a space-separated list of &lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;start&lt;/span&gt;&lt;span style=" font-weight:600;"&gt;,&lt;/span&gt;&lt;span style=" font-weight:700;"&gt;length&lt;/span&gt;&lt;/p&gt;&lt;p&gt;pairs where &lt;span style=" font-weight:700;"&gt;start&lt;/span&gt; is the index of the first base of a Target, and length is its &lt;span style=" font-weight:700;"&gt;length&lt;/span&gt;.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;如果指定了一个或多个目标，则合法的引物对必须至少包含其中一个目标。目标可以是简单的序列重复位点（例如 CA 重复）或单碱基对多态性。值应为空格分隔的&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;起始位置&lt;/span&gt;&lt;span style=" font-weight:600;"&gt;，&lt;/span&gt;&lt;span style=" font-weight:700;"&gt;长度&lt;/span&gt;&lt;/p&gt;&lt;p&gt;对，其中 &lt;span style=" font-weight:700;"&gt;起始位置&lt;/span&gt; 是目标第一个碱基的索引，&lt;span style=" font-weight:700;"&gt;长度&lt;/span&gt; 为其长度。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;If this list is not empty, then the forward OR the reverse primer must overlap one of these junction points by at least &lt;span style=" font-weight:700;"&gt;3 Prime Junction Overlap&lt;/span&gt; nucleotides at the 3' end and at least &lt;span style=" font-weight:700;"&gt;5 Prime Junction Overlap&lt;/span&gt; nucleotides at the 5' end.&lt;/p&gt;&lt;p&gt;In more detail: The junction associated with a given position is the space immediately to the right of that position in the template sequence on the strand given as input.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;如果此列表不为空，则正向引物或反向引物必须在 3' 端与这些连接点之一至少重叠 &lt;span style=" font-weight:700;"&gt;3' 连接重叠&lt;/span&gt; 个核苷酸，在 5' 端至少重叠 &lt;span style=" font-weight:700;"&gt;5' 连接重叠&lt;/span&gt; 个核苷酸。&lt;/p&gt;&lt;p&gt;更详细地说：给定位置对应的连接点是模板序列输入链上该位置右侧紧邻的空隙。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;A sub-region of the given sequence in which to pick primers. For example, often the first dozen or so bases of a sequence are vector, and should be excluded from consideration. The value for this parameter has the form&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;start&lt;/span&gt;&lt;span style=" font-weight:600;"&gt;,&lt;/span&gt;&lt;span style=" font-weight:700;"&gt;length&lt;/span&gt;&lt;/p&gt;&lt;p&gt;where &lt;span style=" font-weight:700;"&gt;start&lt;/span&gt; is the index of the first base to consider, and &lt;span style=" font-weight:700;"&gt;length&lt;/span&gt; is the number of subsequent bases in the primer-picking region.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;给定序列中用于选择引物的子区域。例如，序列的前十几个碱基通常是载体，应将其排除在考虑范围之外。此参数的值格式为&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;起始位置&lt;/span&gt;&lt;span style=" font-weight:600;"&gt;，&lt;/span&gt;&lt;span style=" font-weight:700;"&gt;长度&lt;/span&gt;&lt;/p&gt;&lt;p&gt;其中 &lt;span style=" font-weight:700;"&gt;起始位置&lt;/span&gt; 是要考虑的第一个碱基的索引，&lt;span style=" font-weight:700;"&gt;长度&lt;/span&gt; 是引物选择区域中后续碱基的数量。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Force Right Primer End</source>
            <translation>强制右引物终止</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Forces the 3' end of the left primer to be at the indicated position. Primers are also picked if they violate certain constraints. The default value indicates that the end of the left primer can be anywhere.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;强制左侧引物的 3' 端位于指定位置。即使违反某些约束条件，引物仍会被选择。默认值表示左侧引物的末端可以是任意位置。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Forces the 5' end of the left primer to be at the indicated position. Primers are also picked if they violate certain constraints. The default value indicates that the start of the left primer can be anywhere.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;强制左侧引物的 5' 端位于指定位置。即使违反某些约束条件，引物仍会被选择。默认值表示左侧引物的起始可以是任意位置。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of &lt;span style=" font-weight:700;"&gt;Five Matches on Primer's 5'&lt;/span&gt; for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;相当于内部寡核苷酸的 &lt;span style=" font-weight:700;"&gt;引物 5' 五碱基匹配&lt;/span&gt; 参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Five Matches on Primer's 3'</source>
            <translation>引物 3' 五碱基匹配</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of &lt;span style=" font-weight:700;"&gt;Five Matches on Primer's 3'&lt;/span&gt; for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;相当于内部寡核苷酸的 &lt;span style=" font-weight:700;"&gt;引物 3' 五碱基匹配&lt;/span&gt; 参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Five Matches on Internal Oligo's 3'</source>
            <translation>内部寡核苷酸 3' 五碱基匹配</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;This parameter should be considered EXPERIMENTAL at this point. Please check the output carefully; some erroneous inputs might cause an error in Primer3.&lt;br&gt;&lt;br&gt;
Index of the first base of a start codon. This parameter allows Primer3 to select primer pairs to create in-frame amplicons e.g. to create a template for a fusion protein. Primer3 will attempt to select an in-frame left primer, ideally starting at or to the left of the start codon, or to the right if necessary. Negative values of this parameter are legal if the actual start codon is to the left of available sequence. If this parameter is non-negative Primer3 signals an error if the codon at the position specified by this parameter is not an ATG. A value less than or equal to -10^6 indicates that Primer3 should ignore this parameter.&lt;br&gt;&lt;br&gt;
Primer3 selects the position of the right primer by scanning right from the left primer for a stop codon. Ideally the right primer will end at or after the stop codon.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;此参数目前应视为实验性的。请仔细检查输出；某些错误输入可能导致 Primer3 出错。&lt;br&gt;&lt;br&gt;
起始密码子第一个碱基的索引。此参数允许 Primer3 选择引物对以创建同阅读框扩增产物，例如创建融合蛋白的模板。Primer3 将尝试选择同阅读框的左侧引物，理想情况下从起始密码子处或其左侧开始，必要时也可从右侧开始。如果实际起始密码子位于可用序列左侧，则此参数的负值是合法的。如果此参数为非负值，且该参数指定位置的密码子不是 ATG，则 Primer3 将报告错误。小于或等于 -10^6 的值表示 Primer3 应忽略此参数。&lt;br&gt;&lt;br&gt;
Primer3 通过从左侧引物向右扫描终止密码子来确定右侧引物的位置。理想情况下，右侧引物应在终止密码子处或之后结束。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Forces the 5' end of the right primer to be at the indicated position. Primers are also picked if they violate certain constraints. The default value indicates that the start of the right primer can be anywhere.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;强制右侧引物的 5' 端位于指定位置。即使违反某些约束条件，引物仍会被选择。默认值表示右侧引物的起始可以是任意位置。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Force Right Primer Start</source>
            <translation>强制右引物起始</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Forces the 3' end of the right primer to be at the indicated position. Primers are also picked if they violate certain constraints. The default value indicates that the end of the right primer can be anywhere.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;强制右侧引物的 3' 端位于指定位置。即使引物违反某些约束条件，也仍会被选取。默认值表示右侧引物的末端可以位于任意位置。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The sequence of the start codon, by default ATG. Some bacteria use different start codons, this tag allows one to specify alternative start codons.

Any triplet can be provided as start codon.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;起始密码子的序列，默认为 ATG。某些细菌使用不同的起始密码子，此参数可指定替代起始密码子。

任何三联体均可作为起始密码子。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>ATG</source>
            <translation>ATG</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Product Size Ranges</source>
            <translation>产物大小范围</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Max Library Mispriming</source>
            <translation>最大库错误引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Max 3' Stability</source>
            <translation>最大 3' 稳定性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Pair Max Library Mispriming</source>
            <translation>引物对最大库错误引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;This is the most stable monomer structure of internal oligo calculated by thermodynamic approach. The hairpin loops, bulge loops, internal loops, internal single mismatches, dangling ends, terminal mismatches have been considered. This parameter is calculated only if &lt;span style=" font-weight:700;"&gt;Use Thermodynamic Oligo Alignment&lt;/span&gt; is checked. The default value is 10 degrees lower than the default value of &lt;span style=" font-weight:700;"&gt;Primer Tm Min&lt;/span&gt;. &lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;这是由热力学方法计算的内部寡核苷酸最稳定单体结构。已考虑发夹环、鼓泡环、内部环、内部单碱基错配、悬垂末端和末端错配。此参数仅在勾选&lt;span style=" font-weight:700;"&gt;使用热力学寡核苷酸比对&lt;/span&gt;时计算。默认值比&lt;span style=" font-weight:700;"&gt;引物 Tm 最小值&lt;/span&gt;的默认值低 10 度。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The annealing temperature (Celsius) used in the PCR reaction. Usually it is chosen up to 10°C below the melting temperature of the primers. If provided, Primer3 will calculate the fraction of primers bound at the provided annealing temperature for each oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;PCR 反应中使用的退火温度（摄氏度）。通常选择低于引物熔解温度 10°C 以内。若提供该值，Primer3 将计算每条寡核苷酸在指定退火温度下的引物结合比例。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Primer Bound</source>
            <translation>引物结合</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Minimum, Optimum, and Maximum acceptable fraction of primer bound at &lt;span style=" font-weight:700;"&gt;Annealing Temperature&lt;/span&gt; for a primer oligo in percent.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;引物寡核苷酸在&lt;span style=" font-weight:700;"&gt;退火温度&lt;/span&gt;下结合比例的最低值、最优值和最大值（百分比）。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Annealing Temperature</source>
            <translation>退火温度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Use Thermodynamic Oligo Alignment</source>
            <translation>使用热力学寡核苷酸比对</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Same as&lt;span style=" font-weight:700;"&gt; Max 3' Self Complementarity&lt;/span&gt; but is based on thermodynamical approach - the stability of structure is analyzed.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;与&lt;span style=" font-weight:700;"&gt; 最大 3' 自互补性&lt;/span&gt;相同，但基于热力学方法——分析结构稳定性。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Same as &lt;span style=" font-weight:700;"&gt;Max 3' Pair Complementarity&lt;/span&gt; but for calculating the score (melting temperature of structure) thermodynamical approach is used.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;与&lt;span style=" font-weight:700;"&gt;最大 3' 引物对互补性&lt;/span&gt;相同，但计算得分（结构熔解温度）时使用热力学方法。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Max 3' Pair Complementarity</source>
            <translation>最大 3' 引物对互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Describes the tendency of a primer to bind to itself (interfering with target sequence binding). It will score ANY binding occurring within the entire primer sequence.&lt;/p&gt;&lt;p&gt;It is the maximum allowable local alignment score when testing a single primer for (local) self-complementarity. Local self-complementarity is taken to predict the tendency of primers to anneal to each other without necessarily causing self-priming in the PCR. The scoring system gives 1.00 for complementary bases, -0.25 for a match of any base (or N) with an N, -1.00 for a mismatch, and -2.00 for a gap. Only single-base-pair gaps are allowed.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;描述引物与自身结合的趋势（干扰靶序列结合）。它将对整个引物序列中发生的任何结合进行评分。&lt;/p&gt;&lt;p&gt;这是检测单个引物（局部）自互补性时的最大允许局部比对得分。局部自互补性用于预测引物彼此退火的趋势，但不一定导致 PCR 中引物自身延伸。评分体系中，互补碱基得 1.00 分，任意碱基（或 N）与 N 配对得 -0.25 分，错配得 -1.00 分，空位得 -2.00 分。仅允许单碱基对空位。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: Max Self Complementarity</source>
            <translation>热力学：最大自互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The same as &lt;span style=" font-weight:700;"&gt;Max Self Complementarity&lt;/span&gt; but all calculations are based on thermodynamical approach.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;与&lt;span style=" font-weight:700;"&gt;最大自互补性&lt;/span&gt;相同，但所有计算均基于热力学方法。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: Max Primer Hairpin	</source>
            <translation>热力学：最大引物发夹	</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: Max 3' Self Complementarity</source>
            <translation>热力学：最大 3' 自互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Max Pair Complementarity</source>
            <translation>最大引物对互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Describes the tendency of the left primer to bind to the right primer.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;描述左侧引物与右侧引物结合的趋势。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: Max Pair Complementarity</source>
            <translation>热力学：最大引物对互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Describes the tendency of the left primer to bind to the right primer. It is the maximum allowable local alignment score when testing for complementarity between left and right primers. It is similar to &lt;span style=" font-weight:700;"&gt;Max Self Complementarity&lt;/span&gt;.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;描述左侧引物与右侧引物结合的趋势。这是检测左右引物间互补性时的最大允许局部比对得分。类似于&lt;span style=" font-weight:700;"&gt;最大自互补性&lt;/span&gt;。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Tries to bind the 3'-END to a identical primer and scores the best binding it can find. This is critical for primer quality because it allows primers use itself as a target and amplify a short piece (forming a primer-dimer). These primers are then unable to bind and amplify the target sequence.&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;Max 3' Self Complementarity&lt;/span&gt; is the maximum allowable 3'-anchored global alignment score when testing a single primer for self-complementarity. The 3'-anchored global alignment score is taken to predict the likelihood of PCR-priming primer-dimers.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;尝试将 3' 末端与相同引物结合，并对找到的最佳结合进行评分。这对引物质量至关重要，因为它允许引物将自身作为靶标扩增一段短片段（形成引物二聚体）。这些引物将无法结合和扩增靶序列。&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;最大 3' 自互补性&lt;/span&gt;是检测单个引物自互补性时的最大允许 3' 锚定全局比对得分。3' 锚定全局比对得分用于预测 PCR 引物延伸引物二聚体的可能性。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: Max 3' Pair Complementarity</source>
            <translation>热力学：最大 3' 引物对互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Max Self Complementarity</source>
            <translation>最大自互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Max 3' Self Complementarity</source>
            <translation>最大 3' 自互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Use thermodynamic models to calculate the the propensity of oligos to anneal to undesired sites in the template sequence.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;使用热力学模型计算寡核苷酸退火到模板序列中非期望位点的倾向性。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Use Thermodynamic Template Alignment	</source>
            <translation>使用热力学模板比对	</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: Max Template Mispriming</source>
            <translation>热力学：最大模板错误引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Similar to &lt;span style=" font-weight:700;"&gt;Max template mispriming&lt;/span&gt; but assesses alternative binding sites in the template using thermodynamic models. This parameter specifies the maximum allowed melting temperature of an oligo (primer) at an &amp;quot;ectopic&amp;quot; site within the template sequence; 47.0 would be a reasonable choice if &lt;span style=" font-weight:700;"&gt;Primer Tm Min&lt;/span&gt; is 57.0.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;类似于 &lt;span style=" font-weight:700;"&gt;最大模板错误引伸&lt;/span&gt; ，但使用热力学模型评估模板中的替代结合位点。该参数指定寡聚物（引物）在模板序列中 &amp;quot;异位&amp;quot; 位点处允许的最大熔解温度；如果 &lt;span style=" font-weight:700;"&gt;引物 Tm 最小值&lt;/span&gt; 为 57.0，则 47.0 是合理的选择。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The maximum allowed similarity to ectopic sites in the template. A negative value means do not check.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;模板中异位位点允许的最大相似性。负值表示不检查。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: Pair Max Template Mispriming</source>
            <translation>TH：引物对最大模板错引</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The maximum allowed summed melting temperatures of both primers at ectopic sites within the template (with the two primers in an orientation that would allow PCR amplification.) The melting temperatures are calculated as for &lt;span style=" font-weight:700;"&gt;TH: Max Template Mispriming&lt;/span&gt;.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;两条引物在模板异位位点的熔解温度总和允许最大值（两条引物处于允许 PCR 扩增的方向）。熔解温度计算方法与&lt;span style=" font-weight:700;"&gt;TH：最大模板错引&lt;/span&gt;相同。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The maximum allowed summed similarity of both primers to ectopic sites in the template. A negative value means do not check.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;两条引物对模板异位位点的相似性总和允许最大值。负值表示不检查。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Advanced Settings</source>
            <translation>高级设置</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;This section covers more accurate settings, which are related to &lt;span style=" font-weight:700;"&gt;General Settings&lt;/span&gt;.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;本节介绍更精确的设置，与&lt;span style=" font-weight:700;"&gt;常规设置&lt;/span&gt;相关。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The 5' end of the left OR the right primer must overlap one of the junctions in &lt;span style=" font-weight:700;"&gt;Overlap Junction List&lt;/span&gt; by this amount. See details in &lt;span style=" font-weight:700;"&gt;Overlap Junction List&lt;/span&gt;.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;左侧或右侧引物的 5' 端必须与&lt;span style=" font-weight:700;"&gt;重叠连接位点列表&lt;/span&gt;中的某个连接位点重叠此长度。详情请参见&lt;span style=" font-weight:700;"&gt;重叠连接位点列表&lt;/span&gt;。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Sequencing Interval</source>
            <translation>测序引物搜索范围</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Defines the space from the calculated position of the 3'end to both sides in which Primer3Plus picks the best primer. Value only used if &lt;span style=" font-weight:700;"&gt;Primer Task&lt;/span&gt; is &lt;span style=" font-weight:700; font-style:italic;"&gt;pick_sequencing_primers&lt;/span&gt;.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;定义 Primer3Plus 在 3' 端计算位置两侧选取最佳引物的范围。仅当&lt;span style=" font-weight:700;"&gt;引物任务&lt;/span&gt;为&lt;span style=" font-weight:700; font-style:italic;"&gt;pick_sequencing_primers&lt;/span&gt;时使用此值。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Max GC in primer 3' end</source>
            <translation>引物 3' 端最大 GC 含量</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Annealing Oligo Concentration</source>
            <translation>退火寡核苷酸浓度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Concentration of Divalent Cations</source>
            <translation>二价阳离子浓度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The maximum number of Gs or Cs allowed in the last five 3' bases of a left or right primer.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;左侧或右侧引物末五个 3' 碱基中允许的最大 G 或 C 数量。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Analogous to &lt;span style=" font-weight:700;"&gt;3' End Distance Between Left Primers&lt;/span&gt;, but for right primers.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;类似于&lt;span style=" font-weight:700;"&gt;左侧引物间 3' 端距离&lt;/span&gt;，但适用于右侧引物。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Defines the space from the 3'end of the primer to the point were the trace signals are readable. Value only used if &lt;span style=" font-weight:700;"&gt;Primer Task&lt;/span&gt; is &lt;span style=" font-weight:700; font-style:italic;"&gt;pick_sequencing_primers&lt;/span&gt;.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;定义从引物 3' 端到电泳信号可读取位置的距离。仅当&lt;span style=" font-weight:700;"&gt;引物任务&lt;/span&gt;为&lt;span style=" font-weight:700; font-style:italic;"&gt;pick_sequencing_primers&lt;/span&gt;时使用此值。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The 3' end of the left OR the right primer must overlap one of the junctions in &lt;span style=" font-weight:700;"&gt;Overlap Junction List&lt;/span&gt; by this amount. See details in &lt;span style=" font-weight:700;"&gt;Overlap Junction List&lt;/span&gt;.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;左侧或右侧引物的 3' 端必须与&lt;span style=" font-weight:700;"&gt;重叠连接位点列表&lt;/span&gt;中的某个连接位点重叠此长度。详情请参见&lt;span style=" font-weight:700;"&gt;重叠连接位点列表&lt;/span&gt;。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>5 Prime Junction Overlap</source>
            <translation>5' 端连接位点重叠</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Sequencing Accuracy</source>
            <translation>测序精度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>First Base Index</source>
            <translation>首个碱基索引</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Sequencing Lead</source>
            <translation>测序前导</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;When returning multiple primer pairs, the minimum number of base pairs between the 3' ends of any two left primers.&lt;/p&gt;&lt;p&gt;Primers with 3' ends at positions e.g. 30 and 31 in the template sequence have a three-prime distance of 1.&lt;/p&gt;&lt;p&gt;In addition to positive values, the values -1 and 0 are acceptable and have special interpretations:&lt;/p&gt;&lt;p&gt;-1 indicates that a given left primer can appear in multiple primer pairs returned by Primer3. This is the default behavior.&lt;/p&gt;&lt;p&gt;0 indicates that a left primer is acceptable if it was not already used. In other words, two left primers are allowed to have the same 3' position provided their 5' positions differ.&lt;/p&gt;&lt;p&gt;For n &amp;gt; 0: A left primer is acceptable if:&lt;/p&gt;&lt;p&gt;NOT(3' end of left primer closer than n to the 3' end of a previously used left primer)&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;当返回多个引物对时，任意两个左引物 3' 末端之间的最小碱基对数。&lt;/p&gt;&lt;p&gt;例如，3' 末端分别位于模板序列第 30 位和第 31 位的引物，其三撇距离为 1。&lt;/p&gt;&lt;p&gt;除正值外，-1 和 0 也是可接受的值，并具有特殊含义：&lt;/p&gt;&lt;p&gt;-1 表示某个左引物可以出现在 Primer3 返回的多个引物对中。这是默认行为。&lt;/p&gt;&lt;p&gt;0 表示如果该左引物尚未被使用，则可以接受。换言之，允许两个左引物具有相同的 3' 位置，前提是它们的 5' 位置不同。&lt;/p&gt;&lt;p&gt;对于 n &amp;gt; 0：在以下条件满足时，左引物可被接受：&lt;/p&gt;&lt;p&gt;不满足（左引物 3' 末端与之前已使用的左引物 3' 末端之间的距离小于 n）&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Sequencing Spacing</source>
            <translation>测序引物间距</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Defines the space from the 3'end of the primer to the 3'end of the next primer on the reverse strand. Value only used if &lt;span style=" font-weight:700;"&gt;Primer Task&lt;/span&gt; is &lt;span style=" font-weight:700; font-style:italic;"&gt;pick_sequencing_primers&lt;/span&gt;.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;定义引物 3'端与反链上下一引物 3'端之间的间隔。仅当&lt;span style=" font-weight:700;"&gt;引物任务&lt;/span&gt;为&lt;span style=" font-weight:700; font-style:italic;"&gt;pick_sequencing_primers&lt;/span&gt;时使用此值。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>3 Prime Junction Overlap</source>
            <translation>3'端连接重叠</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>3' End Distance Between Right Primers	</source>
            <translation>右引物 3'端间距	</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Max #N's accepted</source>
            <translation>最大可接受 N 数</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Non-default values are valid only for sequences with 0 or 1 target regions. If the primer is part of a pair that spans a target and overlaps the target, then multiply this value times the number of nucleotide positions by which the primer overlaps the (unique) target to get the 'position penalty'. The effect of this parameter is to allow Primer3 to include overlap with the target as a term in the objective function.</source>
            <translation>非默认值仅适用于具有 0 或 1 个靶区的序列。如果引物是跨越靶区并与靶区重叠的引物对的一部分，则将此值乘以引物与（唯一）靶区重叠的核苷酸位置数，即可得到'位置罚分'。此参数的作用是允许 Primer3 将靶区重叠作为目标函数中的一项。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>3' End Distance Between Left Primers</source>
            <translation>左引物 3'端间距</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>DMSO Concentration</source>
            <translation>DMSO 浓度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Defines the space from the 3'end of the primer to the 3'end of the next primer on the same strand. Value only used if &lt;span style=" font-weight:700;"&gt;Primer Task&lt;/span&gt; is &lt;span style=" font-weight:700; font-style:italic;"&gt;pick_sequencing_primers&lt;/span&gt;.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;定义引物 3'端与同链上下一引物 3'端之间的间隔。仅当&lt;span style=" font-weight:700;"&gt;引物任务&lt;/span&gt;为&lt;span style=" font-weight:700; font-style:italic;"&gt;pick_sequencing_primers&lt;/span&gt;时使用此值。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Concentration of Monovalent Cations</source>
            <translation>一价阳离子浓度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Formamide Concentration</source>
            <translation>甲酰胺浓度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>DMSO Factor</source>
            <translation>DMSO 系数</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The concentration of DMSO in percent. See PRIMER_DMSO_FACTOR for details of Tm correction.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;DMSO 的百分比浓度。Tm 校正的详细信息请参阅 PRIMER_DMSO_FACTOR。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The melting temperature of primers can be approximately corrected for DMSO:&lt;/p&gt;&lt;p&gt;Tm = Tm (without DMSO) - &lt;span style=" font-weight:700;"&gt;DMSO Factor&lt;/span&gt; * &lt;span style=" font-weight:700;"&gt;DMSO Concentration&lt;/span&gt;&lt;/p&gt;&lt;p&gt;The &lt;span style=" font-weight:700;"&gt;DMSO Concentration&lt;/span&gt; concentration must be given in %.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;引物的熔解温度可针对 DMSO 进行近似校正：&lt;/p&gt;&lt;p&gt;Tm = Tm（无 DMSO）- &lt;span style=" font-weight:700;"&gt;DMSO 系数&lt;/span&gt; * &lt;span style=" font-weight:700;"&gt;DMSO 浓度&lt;/span&gt;&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;DMSO 浓度&lt;/span&gt;必须以 % 给出。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The concentration of formamide in mol/l. The melting temperature of primers can be approximately corrected for formamide:&lt;/p&gt;&lt;p&gt;Tm = Tm (without formamide) +(0.453 * PRIMER_[LEFT/INTERNAL/RIGHT]_4_GC_PERCENT / 100 - 2.88) * &lt;span style=" font-weight:700;"&gt;Formamide Concentration&lt;/span&gt;&lt;/p&gt;&lt;p&gt;The &lt;span style=" font-weight:700;"&gt;Formamide Concentration&lt;/span&gt; correction was suggested by Blake and Delcourt (R D Blake and S G Delcourt. Nucleic Acids Research, 24, 11:2095–2103, 1996).&lt;/p&gt;&lt;p&gt;Convert % into mol/l:&lt;/p&gt;&lt;p&gt;[DMSO in mol/l] = [DMSO in % weight] * 10 / 45.04 g/mol&lt;/p&gt;&lt;p&gt;[DMSO in mol/l] = [DMSO in % volume] * 10 * 1.13 g/cm3 / 45.04 g/mol&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;甲酰胺的浓度（mol/l）。引物的熔解温度可针对甲酰胺进行近似校正：&lt;/p&gt;&lt;p&gt;Tm = Tm（无甲酰胺）+(0.453 * PRIMER_[LEFT/INTERNAL/RIGHT]_4_GC_PERCENT / 100 - 2.88) * &lt;span style=" font-weight:700;"&gt;甲酰胺浓度&lt;/span&gt;&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;甲酰胺浓度&lt;/span&gt;校正方法由 Blake 和 Delcourt 提出（R D Blake and S G Delcourt. Nucleic Acids Research, 24, 11:2095–2103, 1996）。&lt;/p&gt;&lt;p&gt;将 % 转换为 mol/l：&lt;/p&gt;&lt;p&gt;[DMSO in mol/l] = [DMSO in % weight] * 10 / 45.04 g/mol&lt;/p&gt;&lt;p&gt;[DMSO in mol/l] = [DMSO in % volume] * 10 * 1.13 g/cm3 / 45.04 g/mol&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Use formatted output</source>
            <translation>使用格式化输出</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;If this flag is true, produce PRIMER_LEFT_EXPLAIN, PRIMER_RIGHT_EXPLAIN, PRIMER_INTERNAL_EXPLAIN and/or PRIMER_PAIR_EXPLAIN output tags as appropriate.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;若此标志为真，则根据情况输出 PRIMER_LEFT_EXPLAIN、PRIMER_RIGHT_EXPLAIN、PRIMER_INTERNAL_EXPLAIN 和/或 PRIMER_PAIR_EXPLAIN 输出标签。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Print Statistics</source>
            <translation>打印统计</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;If the associated value = 1, then Primer3 will print out the calculated secondary structures&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;若关联值 = 1，则 Primer3 将打印计算出的二级结构。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Print secondary structures</source>
            <translation>打印二级结构</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;If set to 1, treat ambiguity codes as if they were consensus codes when matching oligos to mispriming or mishyb libraries. For example, if this flag is set, then a C in an oligo will be scored as a perfect match to an S in a library sequence, as will a G in the oligo. More importantly, though, any base in an oligo will be scored as a perfect match to an N in the library. This is very bad if the library contains strings of Ns, as no oligo will be legal (and it will take a long time to find this out). So unless you know for sure that your library does not have runs of Ns (or Xs), then set this flag to 0.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;若设为 1，在将寡核苷酸与错误引物结合或错误杂交库匹配时，将简并编码视为一致序列编码。例如，若此标志已设置，寡核苷酸中的 C 将被计为与库序列中 S 的完全匹配，寡核苷酸中的 G 亦然。更重要的是，寡核苷酸中的任何碱基都将被计为与库中 N 的完全匹配。如果库中含有连续的 N 串，这将非常不利，因为没有任何寡核苷酸是合法的（且需要很长时间才能发现此问题）。因此，除非确定库中不含连续的 N（或 X）串，否则请将此标志设为 0。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Treat ambiguity codes in libraries as consensus</source>
            <translation>将库中简并编码视为一致序列</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;If true use primer provided in left, right, or internal primer even if it violates specific constraints.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;若为真，即使左、右或内部引物违反了特定约束，仍使用所提供的引物。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Pick anyway</source>
            <translation>仍然选择</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;This option allows for intelligent design of primers in sequence in which masked regions (for example repeat-masked regions) are lower-cased. (New in v. 1.1.0, added by Maido Remm and Triinu Koressaar)&lt;/p&gt;&lt;p&gt;A value of 1 directs Primer3 to reject primers overlapping lowercase a base exactly at the 3' end.&lt;/p&gt;&lt;p&gt;This property relies on the assumption that masked features (e.g. repeats) can partly overlap primer, but they cannot overlap the 3'-end of the primer. In other words, lowercase bases at other positions in the primer are accepted, assuming that the masked features do not influence the primer performance if they do not overlap the 3'-end of primer.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;此选项允许在掩码区域（例如重复序列掩码区域）以小写表示的序列中智能设计引物。（v. 1.1.0 新增，由 Maido Remm 和 Triinu Koressaar 添加）&lt;/p&gt;&lt;p&gt;值为 1 时，指示 Primer3 拒绝 3'端恰好与小写碱基重叠的引物。&lt;/p&gt;&lt;p&gt;此特性基于以下假设：掩码特征（如重复序列）可以部分与引物重叠，但不能与引物的 3'端重叠。换言之，假设掩码特征在不与引物 3'端重叠时不影响引物性能，则引物其他位置的小写碱基是被接受的。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;This parameter provides a quick-and-dirty way to get Primer3 to accept IUB / IUPAC codes for ambiguous bases (i.e. by changing all unrecognized bases to N). If you wish to include an ambiguous base in an oligo, you must set &lt;span style=" font-weight:700;"&gt;Max #N's accepted&lt;/span&gt; to a 1 (non-0) value.&lt;/p&gt;&lt;p&gt;Perhaps '-' and '* ' should be squeezed out rather than changed to 'N', but currently they simply get converted to N's. The authors invite user comments.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;此参数提供了一种简便方式，使 Primer3 接受 IUB / IUPAC 简并碱基编码（即将所有无法识别的碱基替换为 N）。若要在引物中包含简并碱基，必须将 &lt;span style=" font-weight:700;"&gt;Max #N's accepted&lt;/span&gt; 设为 1（非 0 值）。&lt;/p&gt;&lt;p&gt;或许应将 '-' 和 '* ' 直接去除而非替换为 'N'，但目前它们会被转换为 N。欢迎用户提出意见。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Liberal base</source>
            <translation>宽松碱基</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo Excluded Region</source>
            <translation>内部引物排除区域</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Middle oligos may not overlap any region specified by this tag. The associated value must be a space-separated list of&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;start&lt;/span&gt;&lt;span style=" font-weight:600;"&gt;,&lt;/span&gt;&lt;span style=" font-weight:700;"&gt;length&lt;/span&gt;&lt;/p&gt;&lt;p&gt;pairs, where &lt;span style=" font-weight:700;"&gt;start&lt;/span&gt; is the index of the first base of an excluded region, and &lt;span style=" font-weight:700;"&gt;length&lt;/span&gt; is its length. Often one would make Target regions excluded regions for internal oligos.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;中间引物不得与由此标签指定的任何区域重叠。关联值必须是空格分隔的&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;start&lt;/span&gt;&lt;span style=" font-weight:600;"&gt;,&lt;/span&gt;&lt;span style=" font-weight:700;"&gt;length&lt;/span&gt;&lt;/p&gt;&lt;p&gt;对列表，其中 &lt;span style=" font-weight:700;"&gt;start&lt;/span&gt; 为排除区域第一个碱基的索引，&lt;span style=" font-weight:700;"&gt;length&lt;/span&gt; 为其长度。通常可将 Target 区域设为内部引物的排除区域。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo Overlap Positions</source>
            <translation>内部引物重叠位置</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The 5' end of the middle oligo / probe must overlap one of the junctions in &lt;span style=" font-weight:700;"&gt;Internal Oligo Overlap Positions&lt;/span&gt; by this amount. See details in &lt;span style=" font-weight:700;"&gt;Overlap Junction List&lt;/span&gt;.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;中间引物/探针的 5' 端必须与 &lt;span style=" font-weight:700;"&gt;Internal Oligo Overlap Positions&lt;/span&gt; 中的某个连接处重叠此数量。详见 &lt;span style=" font-weight:700;"&gt;Overlap Junction List&lt;/span&gt;。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo Bound</source>
            <translation>内部引物界限</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo GC%</source>
            <translation>内部引物 GC%</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo Tm</source>
            <translation>内部引物 Tm</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo Size</source>
            <translation>内部引物大小</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of Primer Bound for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部引物对应的 Primer Bound 等效参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of &lt;span style=" font-weight:700;"&gt;TH: Max Self Complementarity&lt;/span&gt; for the internal oligo&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部引物对应的 &lt;span style=" font-weight:700;"&gt;TH: Max Self Complementarity&lt;/span&gt; 等效参数&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Same as &lt;span style=" font-weight:700;"&gt;Internal Oligo Max 3' End Self Complementarity&lt;/span&gt; but for calculating the score (melting temperature of structure) thermodynamical approach is used&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;与 &lt;span style=" font-weight:700;"&gt;Internal Oligo Max 3' End Self Complementarity&lt;/span&gt; 相同，但计算得分（结构熔解温度）时采用热力学方法&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: Internal Oligo Max 3' End Self Complementarity	</source>
            <translation>热力学: 内部引物最大3'端自互补	</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of primer &lt;span style=" font-weight:700;"&gt;Max Self Complementarity&lt;/span&gt; for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部引物对应的引物 &lt;span style=" font-weight:700;"&gt;Max Self Complementarity&lt;/span&gt; 等效参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of primer &lt;span style=" font-weight:700;"&gt;Max 3' Self Complementarity&lt;/span&gt; for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部引物对应的引物 &lt;span style=" font-weight:700;"&gt;Max 3' Self Complementarity&lt;/span&gt; 等效参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo Self Complementarity</source>
            <translation>内部引物自互补</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: Internal Oligo Self Complementarity</source>
            <translation>热力学: 内部引物自互补</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The most stable monomer structure of internal oligo calculated by thermodynamic approach. See &lt;span style=" font-weight:700;"&gt;TH: Max Primer Hairpin&lt;/span&gt;	 for details&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;通过热力学方法计算的内部引物最稳定单体结构。详见 &lt;span style=" font-weight:700;"&gt;TH: Max Primer Hairpin&lt;/span&gt;	&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: Internal Oligo Hairpin</source>
            <translation>热力学: 内部引物发夹</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo Max 3' End Self Complementarity</source>
            <translation>内部引物最大3'端自互补</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo Max Poly-X</source>
            <translation>内部引物最大连续X</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo DNA Concentration</source>
            <translation>内部引物 DNA 浓度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo Formamide Concentration</source>
            <translation>内部引物甲酰胺浓度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Similar to &lt;span style=" font-weight:700;"&gt;Max Library Mispriming&lt;/span&gt; except that this parameter applies to the similarity of candidate internal oligos to the library specified in &lt;span style=" font-weight:700;"&gt;Internal Oligo Mishyb Library&lt;/span&gt;.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;类似于 &lt;span style=" font-weight:700;"&gt;Max Library Mispriming&lt;/span&gt;，但此参数适用于候选内部引物与 &lt;span style=" font-weight:700;"&gt;Internal Oligo Mishyb Library&lt;/span&gt; 中指定库的相似性。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo Min Sequence Quality</source>
            <translation>内部引物最低序列质量</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Parameter for internal oligos analogous to &lt;span style=" font-weight:700;"&gt;Concentration of dNTPs&lt;/span&gt;.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部引物对应的 &lt;span style=" font-weight:700;"&gt;Concentration of dNTPs&lt;/span&gt; 等效参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo [dNTP]</source>
            <translation>内部引物 [dNTP]</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of &lt;span style=" font-weight:700;"&gt;Annealing Oligo Concentration&lt;/span&gt; for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部引物对应的 &lt;span style=" font-weight:700;"&gt;Annealing Oligo Concentration&lt;/span&gt; 等效参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of &lt;span style=" font-weight:700;"&gt;Min sequence quality&lt;/span&gt; for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部引物对应的 &lt;span style=" font-weight:700;"&gt;Min sequence quality&lt;/span&gt; 等效参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of &lt;span style=" font-weight:700;"&gt;Concentration of Monovalent Cations&lt;/span&gt; for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部寡核苷酸的&lt;span style=" font-weight:700;"&gt;单价阳离子浓度&lt;/span&gt;等效参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo DMSO Concentration</source>
            <translation>内部寡核苷酸 DMSO 浓度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of &lt;span style=" font-weight:700;"&gt;Concentration of Divalent Cations&lt;/span&gt; for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部寡核苷酸的&lt;span style=" font-weight:700;"&gt;二价阳离子浓度&lt;/span&gt;等效参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo 5 Prime Junction Overlap</source>
            <translation>内部寡核苷酸 5' 端连接重叠</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo Conc of monovalent cations</source>
            <translation>内部寡核苷酸单价阳离子浓度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of primer &lt;span style=" font-weight:700;"&gt;Max #Ns&lt;/span&gt; for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部寡核苷酸引物的&lt;span style=" font-weight:700;"&gt;最大 N 数&lt;/span&gt;等效参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of &lt;span style=" font-weight:700;"&gt;Formamide Concentration&lt;/span&gt; for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部寡核苷酸的&lt;span style=" font-weight:700;"&gt;甲酰胺浓度&lt;/span&gt;等效参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo Mishyb Library</source>
            <translation>内部寡核苷酸错配杂交文库</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo 3 Prime Junction Overlap</source>
            <translation>内部寡核苷酸 3' 端连接重叠</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo Max Library Mishyb	</source>
            <translation>内部寡核苷酸最大文库错配杂交	</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo conc of divalent cations</source>
            <translation>内部寡核苷酸二价阳离子浓度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of &lt;span style=" font-weight:700;"&gt;DMSO Concentration&lt;/span&gt; for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部寡核苷酸的&lt;span style=" font-weight:700;"&gt;DMSO 浓度&lt;/span&gt;等效参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of primer &lt;span style=" font-weight:700;"&gt;Max poly-X&lt;/span&gt; for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部寡核苷酸引物的&lt;span style=" font-weight:700;"&gt;最大 poly-X&lt;/span&gt;等效参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Equivalent parameter of &lt;span style=" font-weight:700;"&gt;DMSO Factor&lt;/span&gt; for the internal oligo.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部寡核苷酸的&lt;span style=" font-weight:700;"&gt;DMSO 因子&lt;/span&gt;等效参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo DMSO Factor</source>
            <translation>内部寡核苷酸 DMSO 因子</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The 3' end of the middle oligo / probe must overlap one of the junctions in &lt;span style=" font-weight:700;"&gt;Internal Oligo Overlap Positions&lt;/span&gt; by this amount. See details in &lt;span style=" font-weight:700;"&gt;Overlap Junction List&lt;/span&gt;.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;中间寡核苷酸/探针的 3' 端须与&lt;span style=" font-weight:700;"&gt;内部寡核苷酸重叠位置&lt;/span&gt;中的某个连接点重叠此数量。详见&lt;span style=" font-weight:700;"&gt;重叠连接列表&lt;/span&gt;。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Analogous to &lt;span style=" font-weight:700;"&gt;3' End Distance Between Left Primers&lt;/span&gt;, but for internal primer / probe.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;类似于&lt;span style=" font-weight:700;"&gt;左侧引物间 3' 端距离&lt;/span&gt;，但用于内部引物/探针。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Min Internal Oligo End Distance</source>
            <translation>最小内部寡核苷酸末端距离</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;This section describes &amp;quot;penalty weights&amp;quot;, which allow the user to modify the criteria that Primer3 uses to select the &amp;quot;best&amp;quot; primers.&lt;/p&gt;&lt;p&gt;There are two classes of weights: for some parameters there is a 'Lt' (less than) and a 'Gt' (greater than) weight. These are the weights that Primer3 uses when the value is less or greater than (respectively) the specified optimum.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;本节介绍&amp;quot;惩罚权重&amp;quot;，允许用户修改 Primer3 用于选择&amp;quot;最佳&amp;quot;引物的标准。&lt;/p&gt;&lt;p&gt;权重分为两类：某些参数设有'Lt'（小于）和'Gt'（大于）权重。这些是 Primer3 在值小于或大于（分别对应）指定最优值时所使用的权重。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Penalty weight for corressponding parameter of a primer less than (Lt) or greater than (Gt) the optimal value.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;引物对应参数小于（Lt）或大于（Gt）最优值时的罚分权重。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Bound</source>
            <translation>结合比例</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: Self Complementarity</source>
            <translation>TH：自身互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: 3' End Self Complementarity	</source>
            <translation>TH：3' 端自身互补性	</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: Hairpin</source>
            <translation>TH：发夹</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: Template Mispriming</source>
            <translation>TH：模板错误引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Self Complementarity</source>
            <translation>自身互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Penalty weight for a primer parameter different from predefined optimum value.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;引物参数偏离预定义最优值时的罚分权重。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>3' End Self Complementarity</source>
            <translation>3' 端自身互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Template Mispriming</source>
            <translation>模板错误引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Library Mispriming</source>
            <translation>文库错误引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Determines the overall weight of the position penalty in calculating the penalty for a primer.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;确定计算引物罚分时位置罚分的总体权重。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Primer failure rate</source>
            <translation>引物失败率</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Penalty weight for corressponding parameter of a primer pair less than (Lt) or greater than (Gt) the optimal value.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;引物对参数小于（Lt）或大于（Gt）最优值时对应参数的罚分权重。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: Any Complementarity</source>
            <translation>TH：任意互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: 3' End Complementarity</source>
            <translation>TH：3'端互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: Template Mispriming Weight</source>
            <translation>TH：模板误引权重</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Any Complementarity</source>
            <translation>任意互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Penalty weight for a primer pair parameter different from predefined optimum value.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;引物对参数偏离预定义最优值时的罚分权重。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>3' End Complementarity</source>
            <translation>3'端互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Template Mispriming Weight</source>
            <translation>模板误引权重</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Tm Difference</source>
            <translation>Tm 差异</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Primer Penalty Weight</source>
            <translation>引物罚分权重</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo Penalty Weight	</source>
            <translation>内部寡核苷酸罚分权重	</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligos</source>
            <translation>内部寡核苷酸</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal oligo Size</source>
            <translation>内部寡核苷酸长度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Penalty weight for corressponding parameter of a internal oligo less than (Lt) or greater than (Gt) the optimal value.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部寡核苷酸参数小于（Lt）或大于（Gt）最优值时对应参数的罚分权重。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Non-default values are valid only for sequences with 0 or 1 target regions.&lt;/p&gt;&lt;p&gt;If the primer is part of a pair that spans a target and does not overlap the target, then multiply this value times the number of nucleotide positions from the 3' end to the (unique) target to get the 'position penalty'. The effect of this parameter is to allow Primer3 to include nearness to the target as a term in the objective function.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;非默认值仅适用于含 0 或 1 个靶区的序列。&lt;/p&gt;&lt;p&gt;若引物是跨越靶区但不与靶区重叠的引物对的一部分，则将此值乘以从 3' 端到（唯一）靶区之间的核苷酸位数，得到「位置罚分」。此参数使 Primer3 能够将对靶区的接近程度纳入目标函数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;This tag tells Primer3 what task to perform. Legal values are:&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;generic&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Design a primer pair (the classic Primer3 task) if the &lt;span style=" font-weight:700;"&gt;Pick left primer &lt;/span&gt;is checked and &lt;span style=" font-weight:700;"&gt;Pick right primer&lt;/span&gt; is checked. In addition, pick an internal hybridization oligo if &lt;span style=" font-weight:700;"&gt;Pick internal oligo&lt;/span&gt; is checked.&lt;/p&gt;&lt;p&gt;NOTE: If &lt;span style=" font-weight:700;"&gt;Pick left primer&lt;/span&gt;,&lt;span style=" font-weight:700;"&gt; Pick right primer&lt;/span&gt; and &lt;span style=" font-weight:700;"&gt;Pick internal oligo &lt;/span&gt;are checked, then behaves similarly to &lt;span style=" font-weight:700;"&gt;Primer task &lt;/span&gt;is&lt;span style=" font-weight:700;"&gt; pick_primer_list&lt;/span&gt;.&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;check_primers&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 only checks the primers provided in &lt;span style=" font-weight:700;"&gt;Left primer&lt;/span&gt;, &lt;span style=" font-weight:700;"&gt;Internal oligo&lt;/span&gt; and &lt;span style=" font-weight:700;"&gt;Right primer&lt;/span&gt;. It is the only task that does not require a sequence.&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;pick_primer_list&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Pick all primers in sequence (possibly limited by &lt;span style=" font-weight:700;"&gt;Include region&lt;/span&gt;, &lt;span style=" font-weight:700;"&gt;Exclude region&lt;/span&gt;, &lt;span style=" font-weight:700;"&gt;Pair OK Region List&lt;/span&gt;, etc.). Returns the primers sorted by quality starting with the best primers. If &lt;span style=" font-weight:700;"&gt;Pick left primer&lt;/span&gt; and &lt;span style=" font-weight:700;"&gt;Pick right primer &lt;/span&gt;are selected, Primer3 does not to pick primer pairs but generates independent lists of left primers, right primers, and, if requested, internal oligos.&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;pick_sequencing_primers&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Pick primers suited to sequence a region. The position of each primer is calculated for optimal sequencing results.&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;pick_cloning_primers&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Pick primers suited to clone a gene were the start nucleotide and the end nucleotide of the PCR fragment must be fixed, for example to clone an ORF. &lt;span style=" font-weight:700;"&gt;Included region&lt;/span&gt; must be used to indicate the first and the last nucleotide. Due to these limitations Primer3 can only vary the length of the primers. Set &lt;span style=" font-weight:700;"&gt;Pick anyway&lt;/span&gt; to obtain primers even if they violate specific constraints.&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;pick_discriminative_primers&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Pick primers suited to select primers which bind with their end at a specific position. This can be used to force the end of a primer to a polymorphic site, with the goal of discriminating between sequence variants. &lt;span style=" font-weight:700;"&gt;Targets&lt;/span&gt; must be used to provide a single target indicating the last nucleotide of the left (nucleotide before the first nucleotide of the target) and the right primer (nucleotide following the target). The primers border the &lt;span style=" font-weight:700;"&gt;Targets&lt;/span&gt;. Due to these limitations Primer3 can only vary the length of the primers. Set &lt;span style=" font-weight:700;"&gt;Pick anyway&lt;/span&gt; to obtain primers even if they violate specific constraints.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;此标签用于指定 Primer3 执行的任务。合法值为：&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;通用&lt;/span&gt;&lt;/p&gt;&lt;p&gt;若勾选&lt;span style=" font-weight:700;"&gt; 选择左侧引物 &lt;/span&gt;且勾选&lt;span style=" font-weight:700;"&gt; 选择右侧引物&lt;/span&gt;，则设计一对引物（经典 Primer3 任务）。此外，若勾选&lt;span style=" font-weight:700;"&gt; 选择内部寡核苷酸&lt;/span&gt;，则同时选择一个内部杂交寡核苷酸。&lt;/p&gt;&lt;p&gt;注意：若&lt;span style=" font-weight:700;"&gt; 选择左侧引物&lt;/span&gt;、&lt;span style=" font-weight:700;"&gt; 选择右侧引物&lt;/span&gt;和&lt;span style=" font-weight:700;"&gt; 选择内部寡核苷酸 &lt;/span&gt;均已勾选，则行为类似于将&lt;span style=" font-weight:700;"&gt; Primer 任务 &lt;/span&gt;设为&lt;span style=" font-weight:700;"&gt; pick_primer_list&lt;/span&gt;。&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;校验引物&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 仅校验在&lt;span style=" font-weight:700;"&gt; 左侧引物&lt;/span&gt;、&lt;span style=" font-weight:700;"&gt; 内部寡核苷酸&lt;/span&gt;和&lt;span style=" font-weight:700;"&gt; 右侧引物&lt;/span&gt;中提供的引物。这是唯一不需要序列的任务。&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;选择引物列表&lt;/span&gt;&lt;/p&gt;&lt;p&gt;选择序列中的所有引物（可能受&lt;span style=" font-weight:700;"&gt; 包含区域&lt;/span&gt;、&lt;span style=" font-weight:700;"&gt; 排除区域&lt;/span&gt;、&lt;span style=" font-weight:700;"&gt; 引物对有效区域列表&lt;/span&gt;等限制）。返回按质量排序的引物，最优引物排在前面。若勾选&lt;span style=" font-weight:700;"&gt; 选择左侧引物&lt;/span&gt;和&lt;span style=" font-weight:700;"&gt; 选择右侧引物 &lt;/span&gt;，Primer3 不选择引物对，而是分别生成左侧引物列表、右侧引物列表以及（如需要）内部寡核苷酸列表。&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;选择测序引物&lt;/span&gt;&lt;/p&gt;&lt;p&gt;选择适合对特定区域进行测序的引物。每条引物的位置经计算以取得最优测序效果。&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;选择克隆引物&lt;/span&gt;&lt;/p&gt;&lt;p&gt;选择适合克隆基因（PCR 片段的起始核苷酸和终止核苷酸必须固定，例如克隆开放阅读框）的引物。必须使用&lt;span style=" font-weight:700;"&gt; 包含区域&lt;/span&gt;指定第一个和最后一个核苷酸。受这些限制，Primer3 只能调整引物长度。设置&lt;span style=" font-weight:700;"&gt; 仍然选择&lt;/span&gt;可在引物违反特定约束时仍获取引物。&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;选择鉴别性引物&lt;/span&gt;&lt;/p&gt;&lt;p&gt;选择末端结合在特定位置的引物。可将引物末端强制定位至多态性位点，以区分序列变异。必须使用&lt;span style=" font-weight:700;"&gt; 靶位&lt;/span&gt;提供单个靶位，指定左侧引物的最后一个核苷酸（靶位第一个核苷酸前的核苷酸）和右侧引物（靶位之后的核苷酸）。引物位于&lt;span style=" font-weight:700;"&gt; 靶位&lt;/span&gt;两侧。受这些限制，Primer3 只能调整引物长度。设置&lt;span style=" font-weight:700;"&gt; 仍然选择&lt;/span&gt;可在引物违反特定约束时仍获取引物。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Choose preset:</source>
            <translation>选择预设：</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Specifies the Primer3 parameters set. Following presets are available: &lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;Default&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 default parameters. &lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;Default2&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 default parameters with advanced thermodynamics. &lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;qPCR&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 parameters for Quantitative Polymerase Chain Reaction. &lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;Cloning Primers&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 parameters for cloning primers picking. &lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;Annealing Temp&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 parameters for annealing.&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;Secondary Structures&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 parameters for secondary structures estimation.&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;Probe&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 parameters for probe calculation.&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;Recombinase Polymerase Amplification&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Preset with weaker temperature bounds, longer primer and product lengths. Also, this parameter enables &amp;quot;Check complementary&amp;quot; by default (see the &amp;quot;Posterior Actions&amp;quot; tab). &lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;指定 Primer3 参数集。可用预设如下： &lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;默认&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 默认参数。 &lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;默认2&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 默认参数（含高级热力学）。 &lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;qPCR&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 定量聚合酶链式反应参数。 &lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;克隆引物&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 克隆引物选择参数。 &lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;退火温度&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 退火参数。&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;二级结构&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 二级结构估算参数。&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;探针&lt;/span&gt;&lt;/p&gt;&lt;p&gt;Primer3 探针计算参数。&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700; font-style:italic;"&gt;重组酶聚合酶扩增&lt;/span&gt;&lt;/p&gt;&lt;p&gt;温度范围更宽、引物和产物长度更长的预设。此外，此参数默认启用 &amp;quot;检查互补&amp;quot;（参见 &amp;quot;后续操作&amp;quot; 选项卡）。 &lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Default</source>
            <translation>默认</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Default2</source>
            <translation>默认2</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>qPCR</source>
            <translation>定量 PCR</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Cloning Primers</source>
            <translation>克隆引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Annealing Temp</source>
            <translation>退火温度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Secondary Structures</source>
            <translation>二级结构</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Probe</source>
            <translation>探针</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Recombinase Polymerase Amplification</source>
            <translation>重组酶聚合酶扩增</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;If the associated value is checked, then Primer3 will attempt to pick left primers.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;若关联值已勾选，则 Primer3 将尝试选取正向引物。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;If the associated value is checked, then Primer3 will attempt to pick an internal oligo (hybridization probe to detect the PCR product).&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;若关联值已勾选，则 Primer3 将尝试选取内部寡核苷酸（用于检测 PCR 产物的杂交探针）。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Pick internal oligo</source>
            <translation>选取内部寡核苷酸</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;If the associated value is checked, then Primer3 will attempt to pick a right primer.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;若关联值已勾选，则 Primer3 将尝试选取反向引物。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The sequence of a left primer to check and around which to design right primers and optional internal oligos.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;正向引物序列，用于校验并以其为中心设计反向引物和可选的内部寡核苷酸。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The sequence of an internal oligo to check and around which to design left and right primers.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部寡核苷酸序列，用于校验并以其为中心设计正向引物和反向引物。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The sequence of a right primer to check and around which to design left primers and optional internal oligos.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;反向引物序列，用于校验并以其为中心设计正向引物和可选的内部寡核苷酸。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Primer oligos may not overlap any region specified in this tag. The associated value must be a space-separated list of&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;start&lt;/span&gt;&lt;span style=" font-weight:600;"&gt;,&lt;/span&gt;&lt;span style=" font-weight:700;"&gt;length&lt;/span&gt;&lt;/p&gt;&lt;p&gt;pairs where &lt;span style=" font-weight:700;"&gt;start&lt;/span&gt; is the index of the first base of the excluded region, and &lt;span style=" font-weight:700;"&gt;length&lt;/span&gt; is its length. This tag is useful for tasks such as excluding regions of low sequence quality or for excluding regions containing repetitive elements such as ALUs or LINEs.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;引物寡核苷酸不得与该标签指定的任何区域重叠。关联值必须是空格分隔的&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;起始位置&lt;/span&gt;&lt;span style=" font-weight:600;"&gt;,&lt;/span&gt;&lt;span style=" font-weight:700;"&gt;长度&lt;/span&gt;&lt;/p&gt;&lt;p&gt;对列表，其中 &lt;span style=" font-weight:700;"&gt;起始位置&lt;/span&gt; 为排除区域第一个碱基的索引，&lt;span style=" font-weight:700;"&gt;长度&lt;/span&gt; 为该区域的长度。此标签适用于排除低质量序列区域或包含 ALU 或 LINE 等重复元件的区域。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;This tag allows detailed specification of possible locations of left and right primers in primer pairs.&lt;/p&gt;&lt;p&gt;The associated value must be a semicolon-separated list of&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;left_start&lt;/span&gt;,&lt;span style=" font-weight:700;"&gt;left_length&lt;/span&gt;,&lt;span style=" font-weight:700;"&gt;right_start&lt;/span&gt;,&lt;span style=" font-weight:700;"&gt;right_length&lt;/span&gt;&lt;/p&gt;&lt;p&gt;quadruples. The left primer must be in the region specified by &lt;span style=" font-weight:700;"&gt;left_start&lt;/span&gt;,&lt;span style=" font-weight:700;"&gt;left_length&lt;/span&gt; and the right primer must be in the region specified by &lt;span style=" font-weight:700;"&gt;right_start&lt;/span&gt;,&lt;span style=" font-weight:700;"&gt;right_length&lt;/span&gt;. &lt;span style=" font-weight:700;"&gt;left_start&lt;/span&gt; and &lt;span style=" font-weight:700;"&gt;left_length&lt;/span&gt; specify the location of the left primer in terms of the index of the first base in the region and the length of the region. &lt;span style=" font-weight:700;"&gt;right_start&lt;/span&gt; and &lt;span style=" font-weight:700;"&gt;right_length&lt;/span&gt; specify the location of the right primer in analogous fashion. As seen in the example below, if no integers are specified for a region then the location of the corresponding primer is not constrained.&lt;/p&gt;&lt;p&gt;Example:&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;Pair OK Region List&lt;/span&gt;=100,50,300,50 ; 900,60,, ; ,,930,100&lt;/p&gt;&lt;p&gt;Specifies that there are three choices:&lt;/p&gt;&lt;p&gt;Left primer in the 50 bp region starting at position 100 AND right primer in the 50 bp region starting at position 300&lt;/p&gt;&lt;p&gt;OR&lt;/p&gt;&lt;p&gt;Left primer in the 60 bp region starting at position 900 (and right primer anywhere)&lt;/p&gt;&lt;p&gt;OR&lt;/p&gt;&lt;p&gt;Right primer in the 100 bp region starting at position 930 (and left primer anywhere)&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;此标签允许详细指定引物对中正向引物和反向引物的可能位置。&lt;/p&gt;&lt;p&gt;关联值必须是分号分隔的&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;left_start&lt;/span&gt;,&lt;span style=" font-weight:700;"&gt;left_length&lt;/span&gt;,&lt;span style=" font-weight:700;"&gt;right_start&lt;/span&gt;,&lt;span style=" font-weight:700;"&gt;right_length&lt;/span&gt;&lt;/p&gt;&lt;p&gt;四元组列表。正向引物必须位于 &lt;span style=" font-weight:700;"&gt;left_start&lt;/span&gt;,&lt;span style=" font-weight:700;"&gt;left_length&lt;/span&gt; 指定的区域内，反向引物必须位于 &lt;span style=" font-weight:700;"&gt;right_start&lt;/span&gt;,&lt;span style=" font-weight:700;"&gt;right_length&lt;/span&gt; 指定的区域内。&lt;span style=" font-weight:700;"&gt;left_start&lt;/span&gt; 和 &lt;span style=" font-weight:700;"&gt;left_length&lt;/span&gt; 分别指定正向引物区域第一个碱基的索引和区域长度。&lt;span style=" font-weight:700;"&gt;right_start&lt;/span&gt; 和 &lt;span style=" font-weight:700;"&gt;right_length&lt;/span&gt; 以相同方式指定反向引物位置。如下例所示，若某区域未指定整数，则对应引物的位置不受约束。&lt;/p&gt;&lt;p&gt;示例：&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:700;"&gt;Pair OK Region List&lt;/span&gt;=100,50,300,50 ; 900,60,, ; ,,930,100&lt;/p&gt;&lt;p&gt;指定三种选择：&lt;/p&gt;&lt;p&gt;正向引物位于起始位置 100 的 50 bp 区域，且反向引物位于起始位置 300 的 50 bp 区域&lt;/p&gt;&lt;p&gt;或&lt;/p&gt;&lt;p&gt;正向引物位于起始位置 900 的 60 bp 区域（反向引物不限）&lt;/p&gt;&lt;p&gt;或&lt;/p&gt;&lt;p&gt;反向引物位于起始位置 930 的 100 bp 区域（正向引物不限）&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Discards all primers which do not match this match sequence at the 5' end. (New in v. 2.3.6, added by A. Untergasser.)&lt;br/&gt;&lt;br/&gt;The match sequence must be 5 nucleotides long and can contain the following letters:&lt;/p&gt;&lt;p&gt;N Any nucleotide&lt;br/&gt;A Adenine&lt;br/&gt;G Guanine&lt;br/&gt;C Cytosine&lt;br/&gt;T Thymine&lt;br/&gt;R Purine (A or G)&lt;br/&gt;Y Pyrimidine (C or T)&lt;br/&gt;W Weak (A or T)&lt;br/&gt;S Strong (G or C)&lt;br/&gt;M Amino (A or C)&lt;br/&gt;K Keto (G or T)&lt;br/&gt;B Not A (G or C or T)&lt;br/&gt;H Not G (A or C or T)&lt;br/&gt;D Not C (A or G or T)&lt;br/&gt;V Not T (A or G or C)&lt;/p&gt;&lt;p&gt;Any primer which will not match the entire match sequence at the 5' end will be discarded and not evaluated. Setting strict requirements here will result in low quality primers due to the high numbers of primers discarded at this step.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;丢弃所有 5'端不匹配此匹配序列的引物。（v. 2.3.6 新增，由 A. Untergasser 添加。）&lt;br/&gt;&lt;br/&gt;匹配序列必须为 5 个核苷酸长，可使用以下字母：&lt;/p&gt;&lt;p&gt;N 任意核苷酸&lt;br/&gt;A 腺嘌呤&lt;br/&gt;G 鸟嘌呤&lt;br/&gt;C 胞嘧啶&lt;br/&gt;T 胸腺嘧啶&lt;br/&gt;R 嘌呤（A 或 G）&lt;br/&gt;Y 嘧啶（C 或 T）&lt;br/&gt;W 弱（A 或 T）&lt;br/&gt;S 强（G 或 C）&lt;br/&gt;M 氨基（A 或 C）&lt;br/&gt;K 酮基（G 或 T）&lt;br/&gt;B 非 A（G 或 C 或 T）&lt;br/&gt;H 非 G（A 或 C 或 T）&lt;br/&gt;D 非 C（A 或 G 或 T）&lt;br/&gt;V 非 T（A 或 G 或 C）&lt;/p&gt;&lt;p&gt;任何 5'端不能完整匹配该匹配序列的引物都将被丢弃且不予评估。在此处设置过严的条件会导致大量引物在该步骤被丢弃，从而降低引物质量。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Discards all primers which do not match this match sequence at the 3' end. Similar parameter to &lt;span style=" font-weight:700;"&gt;Five Matches on Primer's 5'&lt;/span&gt;, but limits the 3' end. (New in v. 2.3.6, added by A. Untergasser.)&lt;br/&gt;&lt;br/&gt;The match sequence must be 5 nucleotides long and can contain the following letters:&lt;/p&gt;&lt;p&gt;N Any nucleotide&lt;br/&gt;A Adenine&lt;br/&gt;G Guanine&lt;br/&gt;C Cytosine&lt;br/&gt;T Thymine&lt;br/&gt;R Purine (A or G)&lt;br/&gt;Y Pyrimidine (C or T)&lt;br/&gt;W Weak (A or T)&lt;br/&gt;S Strong (G or C)&lt;br/&gt;M Amino (A or C)&lt;br/&gt;K Keto (G or T)&lt;br/&gt;B Not A (G or C or T)&lt;br/&gt;H Not G (A or C or T)&lt;br/&gt;D Not C (A or G or T)&lt;br/&gt;V Not T (A or G or C)&lt;/p&gt;&lt;p&gt;Any primer which will not match the entire match sequence at the 3' end will be discarded and not evaluated. Setting strict requirements here will result in low quality primers due to the high numbers of primers discarded at this step.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;丢弃所有 3'端不匹配此匹配序列的引物。与&lt;span style=" font-weight:700;"&gt;引物 5'端匹配&lt;/span&gt;参数类似，但限制的是 3'端。（v. 2.3.6 新增，由 A. Untergasser 添加。）&lt;br/&gt;&lt;br/&gt;匹配序列必须为 5 个核苷酸长，可使用以下字母：&lt;/p&gt;&lt;p&gt;N 任意核苷酸&lt;br/&gt;A 腺嘌呤&lt;br/&gt;G 鸟嘌呤&lt;br/&gt;C 胞嘧啶&lt;br/&gt;T 胸腺嘧啶&lt;br/&gt;R 嘌呤（A 或 G）&lt;br/&gt;Y 嘧啶（C 或 T）&lt;br/&gt;W 弱（A 或 T）&lt;br/&gt;S 强（G 或 C）&lt;br/&gt;M 氨基（A 或 C）&lt;br/&gt;K 酮基（G 或 T）&lt;br/&gt;B 非 A（G 或 C 或 T）&lt;br/&gt;H 非 G（A 或 C 或 T）&lt;br/&gt;D 非 C（A 或 G 或 T）&lt;br/&gt;V 非 T（A 或 G 或 C）&lt;/p&gt;&lt;p&gt;任何 3'端不能完整匹配该匹配序列的引物都将被丢弃且不予评估。在此处设置过严的条件会导致大量引物在该步骤被丢弃，从而降低引物质量。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Use thermodynamic models to calculate the propensity of oligos to form hairpins and dimers.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;使用热力学模型计算寡核苷酸形成发夹结构和二聚体的倾向。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Tries to bind the 3'-END of the left primer to the right primer and scores the best binding it can find. It is similar to &lt;span style=" font-weight:700;"&gt;Max 3' Self Complementarity&lt;/span&gt;.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;尝试将左侧引物的 3'端与右侧引物结合，并给出找到的最佳结合得分。类似于&lt;span style=" font-weight:700;"&gt;最大 3'端自身互补性&lt;/span&gt;。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal oligo Tm</source>
            <translation>内部寡核苷酸 Tm</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal oligo GC%</source>
            <translation>内部寡核苷酸 GC%</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal oligo Bound</source>
            <translation>内部寡核苷酸结合度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>TH: Internal Oligo 3' End Complementarity</source>
            <translation>TH：内部寡核苷酸 3'端互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;Penalty weight for an internal oligo parameter different from predefined optimum value.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;内部寡核苷酸参数偏离预设最优值时的罚分权重。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo 3' End Complementarity</source>
            <translation>内部寡核苷酸 3'端互补性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo #N's</source>
            <translation>内部寡核苷酸 #N 数</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo Library Mishybing</source>
            <translation>内部寡核苷酸文库错配</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo Sequence Quality</source>
            <translation>内部寡核苷酸序列质量</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Internal Oligo Sequence End Quality</source>
            <translation>内部寡核苷酸序列末端质量</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;In this section user can specify if primer product must overlap exon-exon junction or span intron. This only applies when designing primers for a cDNA (mRNA) sequence with annotated exons.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;在此部分，用户可指定引物产物是否必须跨越外显子-外显子连接区或覆盖内含子。此功能仅适用于为带有外显子注释的 cDNA（mRNA）序列设计引物时。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;This feature allows one to specify if primer product must span intron-exon boundaries.&lt;/p&gt;&lt;p&gt;Checking this option will result in ignoring &lt;span style=" font-style:italic;"&gt;Excluded&lt;/span&gt; and &lt;span style=" font-style:italic;"&gt;Target Regions&lt;/span&gt; from Main section.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;此功能可指定引物产物是否必须跨越内含子-外显子边界。&lt;/p&gt;&lt;p&gt;勾选此选项后，主部分中的&lt;span style=" font-style:italic;"&gt;排除区域&lt;/span&gt;和&lt;span style=" font-style:italic;"&gt;靶区&lt;/span&gt;将被忽略。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The name of the annotation which defines the exons in the mRNA sequence.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;定义 mRNA 序列中外显子的注释名称。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;If the range is set, primer search will be restricted to selected exons. For example:&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:600;"&gt;1-5&lt;/span&gt;&lt;/p&gt;&lt;p&gt;If the range is larger than actual exon range or the starting exon number exceeds number of exons, error message is shown. &lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;若设置了范围，引物搜索将仅限于所选外显子。例如：&lt;/p&gt;&lt;p&gt;&lt;span style=" font-weight:600;"&gt;1-5&lt;/span&gt;&lt;/p&gt;&lt;p&gt;若范围超出实际外显子范围或起始外显子编号超过外显子总数，将显示错误消息。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;In this section user can specify sequence quality of target sequence and related parameters.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;在此部分，用户可指定目标序列的质量及相关参数。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;A list of space separated integers. There must be exactly one integer for each base in the Source Sequence if this argument is non-empty. High numbers indicate high confidence in the base call at that position and low numbers indicate low confidence in the base call at that position.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;空格分隔的整数列表。若此参数非空，源序列中每个碱基必须对应恰好一个整数。数值越高，表示该位置碱基判读的可信度越高；数值越低，表示可信度越低。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The minimum sequence quality allowed within a primer.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;引物内允许的最小序列质量。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The minimum sequence quality allowed within the 3' pentamer of a primer.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;引物 3'五聚体内允许的最小序列质量。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The minimum legal sequence quality.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;最小合法序列质量。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;The maximum legal sequence quality.&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</source>
            <translation>&lt;html&gt;&lt;head/&gt;&lt;body&gt;&lt;p&gt;最大合法序列质量。&lt;/p&gt;&lt;/body&gt;&lt;/html&gt;</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.ui"/>
            <source>Result Settings</source>
            <translation>结果设置</translation>
        </message>
    </context>
    <context>
        <name>Primer3TmCalculatorFactory</name>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorFactory.cpp" line="29"/>
            <source>Primer 3</source>
            <translation>Primer 3</translation>
        </message>
    </context>
    <context>
        <name>Primer3TmCalculatorSettingsWidget</name>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Form</source>
            <translation>表单</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Concentration of DNA strands</source>
            <translation>DNA 链浓度</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>DNA Concentration</source>
            <translation>DNA 浓度</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source> nM</source>
            <translation> nM</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Concentration of monovalent cations</source>
            <translation>一价阳离子浓度</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Monovalent Concentration</source>
            <translation>一价阳离子浓度</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source> mM</source>
            <translation> mM</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Concentration of divalent cations</source>
            <translation>二价阳离子浓度</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Divalent Concentration</source>
            <translation>二价阳离子浓度</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Concentration of deoxynycleotide triphosphate</source>
            <translation>脱氧核苷三磷酸浓度</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>DNTP Concentration</source>
            <translation>DNTP 浓度</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Concentration of DMSO</source>
            <translation>DMSO 浓度</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>DMSO Concentration</source>
            <translation>DMSO 浓度</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source> %</source>
            <translation> %</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Correction factor for DMSO</source>
            <translation>DMSO 校正系数</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>DMSO Factor</source>
            <translation>DMSO 系数</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Concentration of formamide</source>
            <translation>甲酰胺浓度</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Formamide Concentration</source>
            <translation>甲酰胺浓度</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source> mol/l</source>
            <translation> mol/l</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>The maximum sequence length for using the nearest neighbor model. For sequences longer than this, uses the "GC%" formula</source>
            <translation>使用最近邻模型的最大序列长度。超过此长度的序列将使用 "GC%" 公式</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>NN Max Length</source>
            <translation>NN 最大长度</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source> nt</source>
            <translation> nt</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Specifies the table of thermodynamic parameters and the method of melting temperature calculation</source>
            <translation>指定热力学参数表和熔解温度计算方法</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Thermodynamic Table</source>
            <translation>热力学表</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Breslauer</source>
            <translation>Breslauer</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>SantaLucia</source>
            <translation>SantaLucia</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Specifies salt correction formula for the melting temperature calculation</source>
            <translation>指定熔解温度计算的盐校正公式</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Salt Correction Formula</source>
            <translation>盐校正公式</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Schildkraut</source>
            <translation>Schildkraut</translation>
        </message>
        <message>
            <location filename="../src/temperature/Primer3TmCalculatorSettingsWidget.ui"/>
            <source>Owczarzy</source>
            <translation>Owczarzy</translation>
        </message>
    </context>
    <context>
        <name>QObject</name>
        <message>
            <location filename="../src/Primer3Query.cpp" line="167"/>
            <source>Primer</source>
            <translation>引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Query.cpp" line="168"/>
            <source>PCR primer design</source>
            <translation>PCR 引物设计</translation>
        </message>
        <message>
            <location filename="../src/Primer3Query.cpp" line="170"/>
            <source>Excluded regions</source>
            <translation>排除区域</translation>
        </message>
        <message>
            <location filename="../src/Primer3Query.cpp" line="171"/>
            <source>Targets</source>
            <translation>目标</translation>
        </message>
        <message>
            <location filename="../src/Primer3Query.cpp" line="172"/>
            <source>Product size ranges</source>
            <translation>产物大小范围</translation>
        </message>
        <message>
            <location filename="../src/Primer3Query.cpp" line="173"/>
            <source>Number to return</source>
            <translation>返回数量</translation>
        </message>
        <message>
            <location filename="../src/Primer3Query.cpp" line="175"/>
            <source>Max repeat mispriming</source>
            <translation>最大重复错引</translation>
        </message>
        <message>
            <location filename="../src/Primer3Query.cpp" line="176"/>
            <source>Max template mispriming</source>
            <translation>最大模板错引</translation>
        </message>
        <message>
            <location filename="../src/Primer3Query.cpp" line="177"/>
            <source>Max 3' stability</source>
            <translation>最大 3' 稳定性</translation>
        </message>
        <message>
            <location filename="../src/Primer3Query.cpp" line="178"/>
            <source>Pair max repeat mispriming</source>
            <translation>引物对最大重复错引</translation>
        </message>
        <message>
            <location filename="../src/Primer3Query.cpp" line="179"/>
            <source>Pair max template mispriming</source>
            <translation>引物对最大模板错引</translation>
        </message>
    </context>
    <context>
        <name>U2::CheckComplementTask</name>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="37"/>
            <source>Check complement task</source>
            <translation>互补性检查任务</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="44"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="48"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="51"/>
            <source>Sequence object has been closed, abort</source>
            <translation>序列对象已关闭，中止</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="73"/>
            <source>Check complement</source>
            <translation>检查互补性</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="74"/>
            <source>The following filtering settings have been used</source>
            <translation>已使用以下筛选设置</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="76"/>
            <source>Max base pairs in dimers</source>
            <translation>二聚体最大碱基对数</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="76"/>
            <source>bp</source>
            <translation>bp</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="79"/>
            <source>Max dimer GC-content</source>
            <translation>二聚体最大 GC 含量</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="81"/>
            <source>The following primers have been found and processed (red - filtered, green - passed)</source>
            <translation>已发现并处理以下引物（红色 - 被筛选，绿色 - 通过）</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="86"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="141"/>
            <source>No.</source>
            <translation>编号</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="87"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="142"/>
            <source>Strand</source>
            <translation>链</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="88"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="143"/>
            <source>Primer</source>
            <translation>引物</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="89"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="144"/>
            <source>Self-dimer</source>
            <translation>自身二聚体</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="90"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="95"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="145"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="150"/>
            <source>Delta G (kcal/mol)</source>
            <translation>ΔG（kcal/mol）</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="91"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="96"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="146"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="151"/>
            <source>Base Pairs (bp)</source>
            <translation>碱基对 (bp)</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="92"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="97"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="147"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="152"/>
            <source>G/C pairs (bp)</source>
            <translation>G/C 碱基对 (bp)</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="93"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="98"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="148"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="153"/>
            <source>G/C-content (%)</source>
            <translation>G/C 含量 (%)</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="94"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="149"/>
            <source>Hetero-dimer</source>
            <translation>异源二聚体</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="105"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="168"/>
            <source>Forward</source>
            <translation>正向</translation>
        </message>
        <message>
            <location filename="../src/task/CheckComplementTask.cpp" line="121"/>
            <location filename="../src/task/CheckComplementTask.cpp" line="182"/>
            <source>Reverse</source>
            <translation>反向</translation>
        </message>
    </context>
    <context>
        <name>U2::FindExonRegionsTask</name>
        <message>
            <location filename="../src/task/FindExonRegionsTask.cpp" line="90"/>
            <source>Sequence object has been closed, abort</source>
            <translation>序列对象已关闭，中止</translation>
        </message>
        <message>
            <location filename="../src/task/FindExonRegionsTask.cpp" line="95"/>
            <source>Failed to search for exon annotations. The sequence %1 doesn't have any related annotations.</source>
            <translation>未能搜索外显子注释。序列 %1 没有任何相关注释。</translation>
        </message>
    </context>
    <context>
        <name>U2::GTest</name>
        <message>
            <location filename="../src/Primer3Tests.cpp" line="554"/>
            <source>Error in sequence quality data</source>
            <translation>序列质量数据错误</translation>
        </message>
        <message>
            <location filename="../src/Primer3Tests.cpp" line="558"/>
            <source>Sequence quality data missing</source>
            <translation>序列质量数据缺失</translation>
        </message>
        <message>
            <location filename="../src/Primer3Tests.cpp" line="128"/>
            <location filename="../src/Primer3Tests.cpp" line="134"/>
            <source>Illegal SEQUENCE_TARGET value: %1</source>
            <translation>非法 SEQUENCE_TARGET 值：%1</translation>
        </message>
        <message>
            <location filename="../src/Primer3Tests.cpp" line="148"/>
            <source>Illegal SEQUENCE_OVERLAP_JUNCTION_LIST value: %1</source>
            <translation>非法 SEQUENCE_OVERLAP_JUNCTION_LIST 值：%1</translation>
        </message>
        <message>
            <location filename="../src/Primer3Tests.cpp" line="163"/>
            <source>Illegal SEQUENCE_INTERNAL_OVERLAP_JUNCTION_LIST value: %1</source>
            <translation>非法 SEQUENCE_INTERNAL_OVERLAP_JUNCTION_LIST 值：%1</translation>
        </message>
        <message>
            <location filename="../src/Primer3Tests.cpp" line="178"/>
            <source>Illegal SEQUENCE_EXCLUDED_REGION value: %1</source>
            <translation>非法 SEQUENCE_EXCLUDED_REGION 值：%1</translation>
        </message>
        <message>
            <location filename="../src/Primer3Tests.cpp" line="204"/>
            <source>Illegal SEQUENCE_PRIMER_PAIR_OK_REGION_LIST value: %1</source>
            <translation>非法 SEQUENCE_PRIMER_PAIR_OK_REGION_LIST 值：%1</translation>
        </message>
        <message>
            <location filename="../src/Primer3Tests.cpp" line="218"/>
            <source>Illegal SEQUENCE_INCLUDED_REGION value: %1</source>
            <translation>非法 SEQUENCE_INCLUDED_REGION 值：%1</translation>
        </message>
        <message>
            <location filename="../src/Primer3Tests.cpp" line="236"/>
            <location filename="../src/Primer3Tests.cpp" line="243"/>
            <source>Illegal SEQUENCE_INTERNAL_EXCLUDED_REGION value: %1</source>
            <translation>非法 SEQUENCE_INTERNAL_EXCLUDED_REGION 值：%1</translation>
        </message>
        <message>
            <location filename="../src/Primer3Tests.cpp" line="258"/>
            <source>Illegal PRIMER_PRODUCT_SIZE_RANGE value: %1</source>
            <translation>非法 PRIMER_PRODUCT_SIZE_RANGE 值：%1</translation>
        </message>
        <message>
            <location filename="../src/Primer3Tests.cpp" line="409"/>
            <source>Incorrect results num. Pairs: %1, left: %2, right: %3, inernal: %4</source>
            <translation>结果数量不正确。引物对：%1，左侧：%2，右侧：%3，内部：%4</translation>
        </message>
        <message>
            <location filename="../src/Primer3Tests.cpp" line="424"/>
            <location filename="../src/Primer3Tests.cpp" line="435"/>
            <location filename="../src/Primer3Tests.cpp" line="446"/>
            <source>Incorrect parameter: %1</source>
            <translation>参数不正确：%1</translation>
        </message>
        <message>
            <location filename="../src/Primer3Tests.cpp" line="585"/>
            <source>No error, but expected: %1</source>
            <translation>未出现错误，但预期：%1</translation>
        </message>
        <message>
            <location filename="../src/Primer3Tests.cpp" line="588"/>
            <source>An unexpected error. Expected: %1, but Actual: %2</source>
            <translation>出现意外错误。预期：%1，实际：%2</translation>
        </message>
        <message>
            <location filename="../src/Primer3Tests.cpp" line="597"/>
            <source>No warning, but expected: %1</source>
            <translation>未出现警告，但预期：%1</translation>
        </message>
        <message>
            <location filename="../src/Primer3Tests.cpp" line="601"/>
            <source>An unexpected warning. Expected: %1, but Actual: %2</source>
            <translation>出现意外警告。预期：%1，实际：%2</translation>
        </message>
        <message>
            <location filename="../src/Primer3Tests.cpp" line="888"/>
            <location filename="../src/Primer3Tests.cpp" line="896"/>
            <source>%1 is incorrect. Expected:%2, but Actual:%3</source>
            <translation>%1 不正确。预期：%2，实际：%3</translation>
        </message>
    </context>
    <context>
        <name>U2::Primer3ADVContext</name>
        <message>
            <location filename="../src/Primer3Plugin.cpp" line="97"/>
            <source>Primer3...</source>
            <translation>Primer3…</translation>
        </message>
        <message>
            <location filename="../src/Primer3Plugin.cpp" line="132"/>
            <source>Error</source>
            <translation>错误</translation>
        </message>
        <message>
            <location filename="../src/Primer3Plugin.cpp" line="133"/>
            <source>Cannot create an annotation object. Please check settings</source>
            <translation>无法创建注释对象。请检查设置</translation>
        </message>
    </context>
    <context>
        <name>U2::Primer3Dialog</name>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="157"/>
            <source>NONE</source>
            <translation>无</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="158"/>
            <source>HUMAN</source>
            <translation>HUMAN</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="159"/>
            <source>RODENT_AND_SIMPLE</source>
            <translation>RODENT_AND_SIMPLE</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="160"/>
            <source>RODENT</source>
            <translation>RODENT</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="161"/>
            <source>DROSOPHILA</source>
            <translation>DROSOPHILA</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="735"/>
            <source>Task "pick_discriminative_primers" requires exactly one "Targets" region.</source>
            <translation>任务 "pick_discriminative_primers" 要求恰好一个 "Targets" 区域。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="637"/>
            <source>Left primer</source>
            <translation>左侧引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="143"/>
            <source>Save result to file</source>
            <translation>保存到文件</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="80"/>
            <source>Default</source>
            <translation>默认</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="81"/>
            <source>Default2</source>
            <translation>默认 2</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="82"/>
            <source>qPCR</source>
            <translation>定量 PCR</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="83"/>
            <source>Cloning Primers</source>
            <translation>克隆引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="84"/>
            <source>Annealing Temp</source>
            <translation>退火温度</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="85"/>
            <source>Secondary Structures</source>
            <translation>二级结构</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="86"/>
            <source>Probe</source>
            <translation>探针</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="152"/>
            <source>Save to...</source>
            <translation>保存到…</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="520"/>
            <source>The "Include region" should be the only one.</source>
            <translation>"包含区域" 应为唯一区域。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="627"/>
            <source>%1 sequence has incorrect alphabet, should be be simple DNA.</source>
            <translation>%1 序列字符集不正确，应为简单 DNA 序列。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="643"/>
            <source>Left 5' overhang</source>
            <translation>左侧 5' 突出</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="657"/>
            <source>Internal oligo</source>
            <translation>内部寡核苷酸</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="669"/>
            <source>Right primer</source>
            <translation>右侧引物</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="675"/>
            <source>Right 5' overhang</source>
            <translation>右侧 5' 突出</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="702"/>
            <source>Sequence quality list length must be equal to the sequence length. Sequence length = %1, quality list length = %2.</source>
            <translation>序列质量列表长度必须等于序列长度。序列长度 = %1，质量列表长度 = %2。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="751"/>
            <source>At least one primer on the "Main" settings page should be enabled - this is required by the "check_primers" task.</source>
            <translation>"主" 设置页中至少应启用一个引物——这是 "check_primers" 任务的要求。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="754"/>
            <source>The %1 primer on the "Main" settings page is enabled, but not set.</source>
            <translatorcomment>Не нужно удалять этот пробел хоть тут и указвается неточность, он нужен из-за различий грамматики при переводе</translatorcomment>
            <translation>"主" 设置页中的 %1 引物已启用，但未设置。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="761"/>
            <source>left</source>
            <translation>左侧</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="762"/>
            <source>internal</source>
            <translation>内部</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="763"/>
            <source>right</source>
            <translation>右侧</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="858"/>
            <source>%1 parameter(s) have an incorrect value(s), pay attention on red widgets. </source>
            <translation>%1 个参数值不正确，请注意红色控件。 </translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="861"/>
            <source>The following errors are critical and does not allow one to continue calculation: 

</source>
            <translation>以下严重错误将阻止继续计算：&#32;

</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="868"/>
            <source>The following not critical errors are possible: 

</source>
            <translation>可能存在以下非严重错误：&#32;

</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="877"/>
            <source>

In case of calculation, all incorrect values will be ignored. Continue?</source>
            <translation>

若继续计算，所有不正确值将被忽略。继续？</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="886"/>
            <source>The "%1" parameter has incorrect value, please, read the tooltip of this parameter to find out how the correct one looks like.</source>
            <translation>参数 "%1" 的值不正确，请阅读该参数的提示以了解正确值的格式。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="87"/>
            <location filename="../src/Primer3Dialog.cpp" line="1006"/>
            <source>Recombinase Polymerase Amplification</source>
            <translation>重组酶聚合酶扩增</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="786"/>
            <source>Primer Size Ranges should have at least one range.</source>
            <translation>引物大小范围至少应包含一个范围。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="798"/>
            <source>Sequence range region is too small for current product size ranges.</source>
            <translation>序列范围区域对于当前产物大小范围来说太小。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="816"/>
            <source>The priming sequence is too long, please, decrease the region. Maximum length allowed: %1.</source>
            <translation>引物序列过长，请缩短该区域。允许的最大长度：%1。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="826"/>
            <source>Incorrect sum "Included Region Start + First Base Index" - should be more or equal than 0.</source>
            <translation>"Included Region Start + First Base Index" 之和不正确——应大于或等于 0。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="831"/>
            <source>The priming sequence is out of range.
Either make the priming region end "%1" less or equal than the sequence size "%2" plus the first base index value "%3"or mark the sequence as circular.</source>
            <translation>引物序列超出范围。
请将引物区域终止位置 "%1" 设置为小于或等于序列大小 "%2" 加上首碱基索引值 "%3"，或将序列标记为环状。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="842"/>
            <source>Result file path is empty. Please, set this value on the "Result Settings" tab.</source>
            <translation>结果文件路径为空。请在"结果设置"标签页中设置该值。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="874"/>
            <source>

Fix criticals and re-run Primer3.</source>
            <translation>

请修复严重错误并重新运行 Primer3。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="1008"/>
            <source>Info: "Check complementary" has been enabled (see the "Posterior Actions" tab)</source>
            <translation>信息："检查互补性"已启用（参见"后续操作"标签页）</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="1020"/>
            <source>Warning: "Check complementary" requires left and right primers enabled ("Main" page).</source>
            <translation>警告："检查互补性"需要启用左侧引物和右侧引物（"主"页）。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="1022"/>
            <source>Warning: "Check complementary" requires any task but "pick_primer_list" ("Main" page).</source>
            <translation>警告："检查互补性"要求任务不能为 "pick_primer_list"（"主"页）。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="1038"/>
            <source>CSV report</source>
            <translation>CSV 报告</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="1040"/>
            <source>Save CSV report to...</source>
            <translation>保存 CSV 报告至…</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="1143"/>
            <location filename="../src/Primer3Dialog.cpp" line="1152"/>
            <location filename="../src/Primer3Dialog.cpp" line="1161"/>
            <location filename="../src/Primer3Dialog.cpp" line="1173"/>
            <location filename="../src/Primer3Dialog.cpp" line="1226"/>
            <location filename="../src/Primer3Dialog.cpp" line="1232"/>
            <location filename="../src/Primer3Dialog.cpp" line="1267"/>
            <source>Can't parse "%1" value: "%2"</source>
            <translation>无法解析 "%1" 的值："%2"</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="1162"/>
            <source>Incorrect value for "%1" value: "%2"</source>
            <translation>参数 "%1" 的值不正确："%2"</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="1245"/>
            <source>PRIMER_MISPRIMING_LIBRARY value should points to the file from the "%1" directory</source>
            <translation>PRIMER_MISPRIMING_LIBRARY 的值应指向 "%1" 目录中的文件</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="1258"/>
            <source>PRIMER_INTERNAL_MISHYB_LIBRARY value should points to the file from the "%1" directory</source>
            <translation>PRIMER_INTERNAL_MISHYB_LIBRARY 的值应指向 "%1" 目录中的文件</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="1262"/>
            <source>PRIMER_MIN_THREE_PRIME_DISTANCE is unused in the UGENE GUI interface. We may either skip it or set PRIMER_MIN_LEFT_THREE_PRIME_DISTANCE and PRIMER_MIN_RIGHT_THREE_PRIME_DISTANCE to %1. Do you want to set?</source>
            <translation>PRIMER_MIN_THREE_PRIME_DISTANCE 在 UGENE 图形界面中未使用。可以跳过，或将 PRIMER_MIN_LEFT_THREE_PRIME_DISTANCE 和 PRIMER_MIN_RIGHT_THREE_PRIME_DISTANCE 设为 %1。是否设置？</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="919"/>
            <source>Save primer settings</source>
            <translation>保存引物设置</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="930"/>
            <source>Text files</source>
            <translation>文本文件</translation>
        </message>
        <message>
            <location filename="../src/Primer3Dialog.cpp" line="931"/>
            <source>Load settings</source>
            <translation>加载设置</translation>
        </message>
    </context>
    <context>
        <name>U2::Primer3Plugin</name>
        <message>
            <location filename="../src/Primer3Plugin.cpp" line="60"/>
            <source>Primer3</source>
            <translation>Primer3</translation>
        </message>
        <message>
            <location filename="../src/Primer3Plugin.cpp" line="60"/>
            <source>Integrated tool for PCR primers design.</source>
            <translation>集成的 PCR 引物设计工具。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Plugin.cpp" line="65"/>
            <source>Primer3 (no target sequence)...</source>
            <translation>Primer3（无目标序列）…</translation>
        </message>
    </context>
    <context>
        <name>U2::Primer3Task</name>
        <message>
            <location filename="../src/task/Primer3Task.cpp" line="44"/>
            <source>Pick primers task</source>
            <translation>选择引物任务</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3Task.cpp" line="57"/>
            <source>Incorrect sum "Included Region Start + First Base Index" - should be more or equal than 0</source>
            <translation>"Included Region Start + First Base Index" 之和不正确——应大于或等于 0</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3Task.cpp" line="131"/>
            <source>Primer3 failed during execution. Please, fix all possible errors in the dialog before run.</source>
            <translation>Primer3 执行失败。请在运行前修复对话框中的所有错误。</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3Task.cpp" line="176"/>
            <source>Global Primer3 error: "%1". </source>
            <translation>Primer3 全局错误："%1"。 </translation>
        </message>
        <message>
            <location filename="../src/task/Primer3Task.cpp" line="180"/>
            <source>Sequence Primer3 error: "%1".</source>
            <translation>序列 Primer3 错误："%1"。</translation>
        </message>
    </context>
    <context>
        <name>U2::Primer3TopLevelTask</name>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="61"/>
            <source>Find primers with target sequence task</source>
            <translation>查找含目标序列引物任务</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="76"/>
            <source>Find primers without target sequence task</source>
            <translation>查找不含目标序列引物任务</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="138"/>
            <source>The task was canceled by the user</source>
            <translation>任务已被用户取消</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="150"/>
            <source>High any compl</source>
            <translation>任意互补性高</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="151"/>
            <source>High 3' compl</source>
            <translation>3' 互补性高</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="152"/>
            <source>High hairpins</source>
            <translation>发夹倾向高</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="153"/>
            <source>Considered</source>
            <translation>已考虑</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="154"/>
            <source>Too many Ns</source>
            <translation>N 过多</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="155"/>
            <source>In target</source>
            <translation>在目标区</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="156"/>
            <source>In exclude</source>
            <translation>在排除区</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="157"/>
            <source>Not OK reg</source>
            <translation>区域不合格</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="158"/>
            <source>Bad GC%</source>
            <translation>GC 含量异常</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="159"/>
            <source>No GC clamp</source>
            <translation>无 GC 夹</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="160"/>
            <source>Tm too low</source>
            <translation>Tm 过低</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="161"/>
            <source>Tm too high</source>
            <translation>Tm 过高</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="165"/>
            <source>Poly X</source>
            <translation>Poly X</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="166"/>
            <source>High end stab</source>
            <translation>末端稳定性高</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="167"/>
            <source>OK</source>
            <translation>合格</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="171"/>
            <source>th</source>
            <translation>th</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="218"/>
            <source>Left</source>
            <translation>左侧</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="221"/>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="230"/>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="239"/>
            <source>&lt;th&gt; %1 &lt;/th&gt;</source>
            <translation>&lt;th&gt; %1 &lt;/th&gt;</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="227"/>
            <source>Right</source>
            <translation>右侧</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="236"/>
            <source>Internal</source>
            <translation>内部</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="245"/>
            <source>Pair stats</source>
            <translation>引物对统计</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="247"/>
            <source>considered %1, unacceptable product size %2, high end compl %3, ok %4.</source>
            <translation>已考虑 %1，产物大小不可接受 %2，末端互补性高 %3，合格 %4。</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="269"/>
            <source>Failed to find any exon annotations associated with the sequence %1.Make sure the provided sequence is cDNA and has exonic structure annotated</source>
            <translation>未找到与序列 %1 相关的任何外显子注释。请确保提供的序列为 cDNA 且已注释外显子结构</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="281"/>
            <source>The first exon from the selected range [%1,%2] is larger the number of exons (%3). Please set correct exon range.</source>
            <translation>所选范围 [%1,%2] 中的第一个外显子超出外显子总数（%3）。请设置正确的外显子范围。</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="290"/>
            <source>The the selected exon range [%1,%2] is larger the number of exons (%3). Please set correct exon range.</source>
            <translation>所选外显子范围 [%1,%2] 超出外显子总数（%3）。请设置正确的外显子范围。</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="336"/>
            <source>No primers has been found due to the parameters you've set up</source>
            <translation>由于所设置的参数，未找到任何引物</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="338"/>
            <source>All found primers has been filtered due to the "Check complement" parameters</source>
            <translation>所有引物已因"检查互补"参数被过滤</translation>
        </message>
        <message>
            <location filename="../src/task/Primer3TopLevelTask.cpp" line="350"/>
            <source>Object with annotations was removed</source>
            <translation>已删除带注释的对象</translation>
        </message>
    </context>
    <context>
        <name>U2::ProcessPrimer3ResultsToAnnotationsTask</name>
        <message>
            <location filename="../src/task/ProcessPrimer3ResultsToAnnotationsTask.cpp" line="50"/>
            <source>Search primers to annotations</source>
            <translation>搜索引物映射为注释</translation>
        </message>
    </context>
    <context>
        <name>U2::QDPrimerActor</name>
        <message>
            <location filename="../src/Primer3Query.cpp" line="83"/>
            <source>%1 invalid input. Excluded regions.</source>
            <translation>%1 输入无效：排除区域。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Query.cpp" line="92"/>
            <source>%1 invalid input. Targets.</source>
            <translation>%1 输入无效：目标。</translation>
        </message>
        <message>
            <location filename="../src/Primer3Query.cpp" line="101"/>
            <source>%1 invalid input. Product size ranges.</source>
            <translation>%1 输入无效：产物大小范围。</translation>
        </message>
    </context>
</TS>
