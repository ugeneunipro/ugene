<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="zh_CN">
    <context>
        <name>QObject</name>
        <message>
            <location filename="../src/CredentialsAskerCli.cpp" line="126"/>
            <source>Enter password: </source>
            <translation>输入密码： </translation>
        </message>
        <message>
            <location filename="../src/CredentialsAskerCli.cpp" line="177"/>
            <source>Enter user name: </source>
            <translation>输入用户名： </translation>
        </message>
        <message>
            <location filename="../src/CredentialsAskerCli.cpp" line="159"/>
            <location filename="../src/CredentialsAskerCli.cpp" line="184"/>
            <source>Would you like UGENE to remember the password?</source>
            <translation>是否让 UGENE 记住密码？</translation>
        </message>
        <message>
            <location filename="../src/CredentialsAskerCli.cpp" line="155"/>
            <location filename="../src/CredentialsAskerCli.cpp" line="171"/>
            <source>Connect to the '%1' ...
</source>
            <translation>正在连接到 '%1' …
</translation>
        </message>
        <message>
            <location filename="../src/CredentialsAskerCli.cpp" line="156"/>
            <location filename="../src/CredentialsAskerCli.cpp" line="172"/>
            <source>You are going to log in as '%1'.
</source>
            <translation>即将以 '%1' 身份登录。
</translation>
        </message>
        <message>
            <location filename="../src/CredentialsAskerCli.cpp" line="173"/>
            <source>Would you like to log in as another user?</source>
            <translation>是否以其他用户身份登录？</translation>
        </message>
    </context>
    <context>
        <name>U2::AddPluginTask</name>
        <message>
            <location filename="../src/PluginSupportImpl.cpp" line="342"/>
            <source>Add plugin task: %1</source>
            <translation>添加插件任务：%1</translation>
        </message>
        <message>
            <location filename="../src/PluginSupportImpl.cpp" line="356"/>
            <source>Plugin is already loaded: %1</source>
            <translation>插件已加载：%1</translation>
        </message>
        <message>
            <location filename="../src/PluginSupportImpl.cpp" line="364"/>
            <source>Plugin %1 depends on %2 which is not loaded</source>
            <translation>插件 %1 依赖的 %2 未加载</translation>
        </message>
        <message>
            <location filename="../src/PluginSupportImpl.cpp" line="368"/>
            <source>Plugin %1 depends on %2 which is available, but the version is too old</source>
            <translation>插件 %1 依赖的 %2 可用但版本过旧</translation>
        </message>
        <message>
            <location filename="../src/PluginSupportImpl.cpp" line="379"/>
            <source>Plugin loading error: %1, Error string %2</source>
            <translation>插件加载错误：%1，错误信息 %2</translation>
        </message>
        <message>
            <location filename="../src/PluginSupportImpl.cpp" line="440"/>
            <source>Plugin loading error: %1. Verification failed.</source>
            <translation>插件加载错误：%1。验证失败。</translation>
        </message>
        <message>
            <location filename="../src/PluginSupportImpl.cpp" line="460"/>
            <source>Plugin initialization routine was not found: %1</source>
            <translation>未找到插件初始化例程：%1</translation>
        </message>
        <message>
            <location filename="../src/PluginSupportImpl.cpp" line="466"/>
            <source>Plugin initialization failed: %1</source>
            <translation>插件初始化失败：%1</translation>
        </message>
    </context>
    <context>
        <name>U2::ConsoleLogDriver</name>
        <message>
            <location filename="../src/ConsoleLogDriver.cpp" line="81"/>
            <source>Specifies the format of a log line.</source>
            <translation>指定日志行的格式。</translation>
        </message>
        <message>
            <location filename="../src/ConsoleLogDriver.cpp" line="82"/>
            <source>Specifies the format of a log line.

Use the following notations: L - level, C - category, YYYY or YY - year, MM - month, dd - day, hh - hour, mm - minutes, ss - seconds, zzz - milliseconds. 

By default, logformat="[L][hh:mm]".</source>
            <translation>指定日志行的格式。

使用以下标记：L - 级别，C - 类别，YYYY 或 YY - 年，MM - 月，dd - 日，hh - 时，mm - 分，ss - 秒，zzz - 毫秒。

默认值为 logformat="[L][hh:mm]"。</translation>
        </message>
        <message>
            <location filename="../src/ConsoleLogDriver.cpp" line="87"/>
            <source>"&lt;format_string&gt;"</source>
            <translation>"&lt;格式字符串&gt;"</translation>
        </message>
        <message>
            <location filename="../src/ConsoleLogDriver.cpp" line="91"/>
            <source>Sets the log level.</source>
            <translation>设置日志级别。</translation>
        </message>
        <message>
            <location filename="../src/ConsoleLogDriver.cpp" line="92"/>
            <source>Sets the log level per category. If a category is not specified, the log level is applied to all categories.

The following categories are available: 
"Algorithms", "Console", "Core Services", "Input/Output", "Performance", "Remote Service", "Scripts", "Tasks".

The following log levels are available: TRACE, DETAILS, INFO, ERROR or NONE.

By default, loglevel="ERROR".</source>
            <translation>按类别设置日志级别。若未指定类别，则日志级别应用于所有类别。

可用类别：
"Algorithms"、"Console"、"Core Services"、"Input/Output"、"Performance"、"Remote Service"、"Scripts"、"Tasks"。

可用日志级别：TRACE、DETAILS、INFO、ERROR 或 NONE。

默认值为 loglevel="ERROR"。</translation>
        </message>
        <message>
            <location filename="../src/ConsoleLogDriver.cpp" line="99"/>
            <source>"&lt;category1&gt;=&lt;level1&gt; [&lt;category2&gt;=&lt;level2&gt; ...]" | &lt;level&gt;</source>
            <translation>"&lt;category1&gt;=&lt;level1&gt; [&lt;category2&gt;=&lt;level2&gt; ...]" | &lt;level&gt;</translation>
        </message>
        <message>
            <location filename="../src/ConsoleLogDriver.cpp" line="102"/>
            <source>Enables colored output.</source>
            <translation>启用彩色输出。</translation>
        </message>
    </context>
    <context>
        <name>U2::DisableServiceTask</name>
        <message>
            <location filename="../src/ServiceRegistryImpl.cpp" line="280"/>
            <source>Disable '%1' service</source>
            <translation>禁用 '%1' 服务</translation>
        </message>
        <message>
            <location filename="../src/ServiceRegistryImpl.cpp" line="293"/>
            <source>Service is not registered</source>
            <translation>服务未注册</translation>
        </message>
        <message>
            <location filename="../src/ServiceRegistryImpl.cpp" line="294"/>
            <source>Service is not enabled</source>
            <translation>服务未启用</translation>
        </message>
        <message>
            <location filename="../src/ServiceRegistryImpl.cpp" line="300"/>
            <source>Active top-level task name: %1</source>
            <translation>活动的顶层任务名称：%1</translation>
        </message>
        <message>
            <location filename="../src/ServiceRegistryImpl.cpp" line="302"/>
            <source>Active task was found</source>
            <translation>已找到活动任务</translation>
        </message>
    </context>
    <context>
        <name>U2::DocumentFormatRegistryImpl</name>
        <message>
            <location filename="../src/DocumentFormatRegistryImpl.cpp" line="171"/>
            <source>UGENE Database</source>
            <translation>UGENE 数据库</translation>
        </message>
    </context>
    <context>
        <name>U2::EnableServiceTask</name>
        <message>
            <location filename="../src/ServiceRegistryImpl.cpp" line="219"/>
            <source>Service is enabled</source>
            <translation>服务已启用</translation>
        </message>
        <message>
            <location filename="../src/ServiceRegistryImpl.cpp" line="220"/>
            <source>Service is not registered</source>
            <translation>服务未注册</translation>
        </message>
        <message>
            <location filename="../src/ServiceRegistryImpl.cpp" line="225"/>
            <source>Circular service dependency: %1</source>
            <translation>循环服务依赖：%1</translation>
        </message>
        <message>
            <location filename="../src/ServiceRegistryImpl.cpp" line="231"/>
            <source>Required services are not enabled: %1</source>
            <translation>所需服务未启用：%1</translation>
        </message>
        <message>
            <location filename="../src/ServiceRegistryImpl.cpp" line="179"/>
            <source>Enable '%1' service</source>
            <translation>启用「%1」服务</translation>
        </message>
    </context>
    <context>
        <name>U2::LoadAllPluginsTask</name>
        <message>
            <location filename="../src/PluginSupportImpl.cpp" line="78"/>
            <source>Loading start up plugins</source>
            <translation>正在加载启动插件</translation>
        </message>
        <message>
            <location filename="../src/PluginSupportImpl.cpp" line="108"/>
            <source>File not found: %1</source>
            <translation>未找到文件：%1</translation>
        </message>
        <message>
            <location filename="../src/PluginSupportImpl.cpp" line="113"/>
            <source>Invalid file format: %1</source>
            <translation>无效的文件格式：%1</translation>
        </message>
    </context>
    <context>
        <name>U2::LogCategories</name>
        <message>
            <location filename="../src/LogSettings.cpp" line="50"/>
            <source>TRACE</source>
            <translation>跟踪</translation>
        </message>
        <message>
            <location filename="../src/LogSettings.cpp" line="51"/>
            <source>DETAILS</source>
            <translation>详情</translation>
        </message>
        <message>
            <location filename="../src/LogSettings.cpp" line="52"/>
            <source>INFO</source>
            <translation>信息</translation>
        </message>
        <message>
            <location filename="../src/LogSettings.cpp" line="53"/>
            <source>ERROR</source>
            <translation>错误</translation>
        </message>
    </context>
    <context>
        <name>U2::PluginDescriptorHelper</name>
        <message>
            <location filename="../src/PluginDescriptor.cpp" line="109"/>
            <location filename="../src/PluginDescriptor.cpp" line="115"/>
            <location filename="../src/PluginDescriptor.cpp" line="121"/>
            <location filename="../src/PluginDescriptor.cpp" line="127"/>
            <source>Required attribute not found %1</source>
            <translation>未找到必需属性 %1</translation>
        </message>
        <message>
            <location filename="../src/PluginDescriptor.cpp" line="138"/>
            <location filename="../src/PluginDescriptor.cpp" line="149"/>
            <location filename="../src/PluginDescriptor.cpp" line="155"/>
            <source>Required element not found %1</source>
            <translation>未找到必需元素 %1</translation>
        </message>
        <message>
            <location filename="../src/PluginDescriptor.cpp" line="162"/>
            <source>Not valid value: '%1', plugin: %2</source>
            <translation>无效值：'%1'，插件：%2</translation>
        </message>
        <message>
            <location filename="../src/PluginDescriptor.cpp" line="170"/>
            <source>Platform arch is unknown: %1</source>
            <translation>平台架构未知：%1</translation>
        </message>
        <message>
            <location filename="../src/PluginDescriptor.cpp" line="177"/>
            <source>Platform bits is unknown: %1</source>
            <translation>平台位数未知：%1</translation>
        </message>
        <message>
            <location filename="../src/PluginDescriptor.cpp" line="196"/>
            <source>Invalid depends token: %1</source>
            <translation>无效的依赖标记：%1</translation>
        </message>
        <message>
            <location filename="../src/PluginDescriptor.cpp" line="255"/>
            <source>Plugin circular dependency detected: %1 &lt;-&gt; %2</source>
            <translation>检测到插件循环依赖：%1 &lt;-&gt; %2</translation>
        </message>
        <message>
            <location filename="../src/PluginDescriptor.cpp" line="344"/>
            <source>Can't satisfy dependencies for %1 !</source>
            <translation>无法满足 %1 的依赖！</translation>
        </message>
    </context>
    <context>
        <name>U2::RegisterServiceTask</name>
        <message>
            <location filename="../src/ServiceRegistryImpl.cpp" line="152"/>
            <source>Register '%1' service</source>
            <translation>注册「%1」服务</translation>
        </message>
        <message>
            <location filename="../src/ServiceRegistryImpl.cpp" line="157"/>
            <source>Service has already registered</source>
            <translation>服务已注册</translation>
        </message>
        <message>
            <location filename="../src/ServiceRegistryImpl.cpp" line="158"/>
            <source>Illegal service state: %1</source>
            <translation>服务状态非法：%1</translation>
        </message>
        <message>
            <location filename="../src/ServiceRegistryImpl.cpp" line="162"/>
            <source>Only one service of specified type is allowed: %1</source>
            <translation>指定类型仅允许一个服务：%1</translation>
        </message>
    </context>
    <context>
        <name>U2::TaskSchedulerImpl</name>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="78"/>
            <location filename="../src/TaskSchedulerImpl.cpp" line="710"/>
            <source>New</source>
            <translation>新建</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="78"/>
            <location filename="../src/TaskSchedulerImpl.cpp" line="712"/>
            <source>Prepared</source>
            <translation>已就绪</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="78"/>
            <location filename="../src/TaskSchedulerImpl.cpp" line="714"/>
            <source>Running</source>
            <translation>运行中</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="78"/>
            <location filename="../src/TaskSchedulerImpl.cpp" line="716"/>
            <source>Finished</source>
            <translation>已完成</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="98"/>
            <source>Canceling task: %1</source>
            <translation>正在取消任务：%1</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="116"/>
            <source>There is not enough memory to finish the task.</source>
            <translation>内存不足，无法完成任务。</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="155"/>
            <source>Subtask {%1} is failed: %2</source>
            <translation>子任务 {%1} 失败：%2</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="482"/>
            <source>Waiting for resource '%1', count: 1</source>
            <translation>正在等待资源 '%1'，数量：1</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="500"/>
            <source>Task resource not found: '%1'</source>
            <translation>未找到任务资源：'%1'</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="508"/>
            <source>Not enough resources for the task, resource: '%1' max: %2%3 requested: %4%5</source>
            <translation>任务资源不足，资源：'%1' 最大：%2%3 请求：%4%5</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="518"/>
            <source>Waiting for the resource: %1</source>
            <translation>等待资源：%1</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="619"/>
            <source>Registering new task: %1</source>
            <translation>注册新任务：%1</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="929"/>
            <source>Deleting task: %1</source>
            <translation>删除任务：%1</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="779"/>
            <source>Promoting task {%1} to '%2'</source>
            <translation>将任务 {%1} 提升至 '%2'</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="147"/>
            <source>Subtask {%1} is canceled %2</source>
            <translation>子任务 {%1} 已取消 %2</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="661"/>
            <source>Unregistering task: %1</source>
            <translation>注销任务：%1</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="781"/>
            <source>Promoting task {%1} to '%2', error '%3'</source>
            <translation>将任务 {%1} 提升至 '%2'，错误 '%3'</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="792"/>
            <source>Starting {%1} task</source>
            <translation>启动 {%1} 任务</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="820"/>
            <source>Task {%1} finished with error: %2</source>
            <translation>任务 {%1} 完成，错误：%2</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="823"/>
            <source>Task {%1} canceled</source>
            <translation>任务 {%1} 已取消</translation>
        </message>
        <message>
            <location filename="../src/TaskSchedulerImpl.cpp" line="826"/>
            <source>Task {%1} finished</source>
            <translation>任务 {%1} 已完成</translation>
        </message>
    </context>
    <context>
        <name>U2::UnregisterServiceTask</name>
        <message>
            <location filename="../src/ServiceRegistryImpl.cpp" line="255"/>
            <source>Unregister '%1' service</source>
            <translation>注销 '%1' 服务</translation>
        </message>
        <message>
            <location filename="../src/ServiceRegistryImpl.cpp" line="260"/>
            <source>Service is not registered</source>
            <translation>服务未注册</translation>
        </message>
    </context>
    <context>
        <name>U2::VerifyPluginTask</name>
        <message>
            <location filename="../src/PluginSupportImpl.cpp" line="486"/>
            <source>Verify plugin task: %1</source>
            <translation>验证插件任务：%1</translation>
        </message>
    </context>
</TS>
