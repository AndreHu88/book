import{G as n,c as a,H as e,o as l}from"./chunks/framework.BQjMPO9S.js";const p="/book/assets/16385160182290.BMvRao6-.jpg",m=JSON.parse('{"title":"Xcode运行脚本","description":"","frontmatter":{},"headers":[{"level":2,"title":"Xcode脚本获取打包时间","slug":"xcode脚本获取打包时间","link":"#xcode脚本获取打包时间","children":[{"level":3,"title":"操作步骤","slug":"操作步骤","link":"#操作步骤","children":[]}]},{"level":2,"title":"每次构建的时候build号自增","slug":"每次构建的时候build号自增","link":"#每次构建的时候build号自增","children":[]}],"relativePath":"tools/xcode/Xcode获取打包时间脚本.md","filePath":"tools/xcode/Xcode获取打包时间脚本.md","lastUpdated":1786379077000}'),i={name:"tools/xcode/Xcode获取打包时间脚本.md"};function t(c,s,r,u,o,d){return l(),a("div",null,[...s[0]||(s[0]=[e('<h1 id="xcode运行脚本" tabindex="-1">Xcode运行脚本 <a class="header-anchor" href="#xcode运行脚本" aria-label="Permalink to &quot;Xcode运行脚本&quot;">​</a></h1><blockquote><p>run script in build phases： 脚本几乎和shell脚本一样，位置在Xcode的Build Phases配置中添加，属于build阶段，默认会在系统自动build之后，installing app之前执行。</p></blockquote><h2 id="xcode脚本获取打包时间" tabindex="-1">Xcode脚本获取打包时间 <a class="header-anchor" href="#xcode脚本获取打包时间" aria-label="Permalink to &quot;Xcode脚本获取打包时间&quot;">​</a></h2><h3 id="操作步骤" tabindex="-1">操作步骤 <a class="header-anchor" href="#操作步骤" aria-label="Permalink to &quot;操作步骤&quot;">​</a></h3><ol><li><p>在Xcode的Build Phases中点击添加脚本 <img src="'+p+`" alt=""></p></li><li><p>在项目的文件夹中创建 buildInfo.plist，并添加以<code>BuildTime</code> 为key的字段</p></li><li><p>在脚本输入框中输入以下代码</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>#!/bin/sh</span></span>
<span class="line"><span></span></span>
<span class="line"><span>set -e</span></span>
<span class="line"><span></span></span>
<span class="line"><span># plist 文件地址</span></span>
<span class="line"><span></span></span>
<span class="line"><span>PLIST_PATH=&quot;./ProjectName/buildInfo.plist&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>BUILD_TIME_KEY=&quot;:BuildTime&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>BUILD_TIME_VALUE=&quot;打包时间:$(date +%m月%d日%H时%M分%S秒)&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>if [ -r &quot;\${PLIST_PATH}&quot; ]; then</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    /usr/libexec/PlistBuddy -c &quot;Set \${BUILD_TIME_KEY} \${BUILD_TIME_VALUE}&quot; &quot;\${PLIST_PATH}&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>else</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    /usr/libexec/PlistBuddy -c &quot;Add \${BUILD_TIME_KEY} string \${BUILD_TIME_VALUE}&quot; &quot;\${PLIST_PATH}&quot;    </span></span>
<span class="line"><span></span></span>
<span class="line"><span>fi</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br></div></div></li><li><p>在代码中读取打包的时间</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>NSString *filePath = [[NSBundle mainBundle] pathForResource:@&quot;buildInfo&quot; ofType:@&quot;plist&quot;];</span></span>
<span class="line"><span>NSDictionary *dict = [NSDictionary dictionaryWithContentsOfFile: filePath];</span></span>
<span class="line"><span>NSString *buildTime = dict[@&quot;BuildTime&quot;];</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br></div></div></li></ol><h2 id="每次构建的时候build号自增" tabindex="-1">每次构建的时候build号自增 <a class="header-anchor" href="#每次构建的时候build号自增" aria-label="Permalink to &quot;每次构建的时候build号自增&quot;">​</a></h2><p>添加如下shell脚本</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>if [ $CONFIGURATION == Release ]; then</span></span>
<span class="line"><span>    echo &quot;当前为 Release Configuration,开始自增 Build&quot;</span></span>
<span class="line"><span>    plist=\${INFOPLIST_FILE}</span></span>
<span class="line"><span>    buildnum=$(/usr/libexec/PlistBuddy -c &quot;Print        </span></span>
<span class="line"><span>    CFBundleVersion&quot; &quot;\${plist}&quot;)</span></span>
<span class="line"><span>if [[ &quot;\${buildnum}&quot; == &quot;&quot; ]]; then</span></span>
<span class="line"><span>    echo &quot;Error：在Plist文件里没有 Build 值&quot;</span></span>
<span class="line"><span>    exit 2</span></span>
<span class="line"><span>fi</span></span>
<span class="line"><span>    buildnum=$(expr $buildnum + 1)</span></span>
<span class="line"><span>    /usr/libexec/PlistBuddy -c &quot;Set CFBundleVersion </span></span>
<span class="line"><span>    $buildnum&quot; &quot;\${plist}&quot;</span></span>
<span class="line"><span>else</span></span>
<span class="line"><span>    echo $CONFIGURATION &quot;当前不为 Release </span></span>
<span class="line"><span>    Configuration&quot;</span></span>
<span class="line"><span>fi</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br></div></div>`,8)])])}const h=n(i,[["render",t]]);export{m as __pageData,h as default};
