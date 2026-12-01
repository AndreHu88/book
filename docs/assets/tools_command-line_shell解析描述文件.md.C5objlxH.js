import{G as n,c as a,H as p,o as l}from"./chunks/framework.BQjMPO9S.js";const m=JSON.parse('{"title":"解析描述文件脚本","description":"","frontmatter":{},"headers":[],"relativePath":"tools/command-line/shell解析描述文件.md","filePath":"tools/command-line/shell解析描述文件.md","lastUpdated":1786379077000}'),e={name:"tools/command-line/shell解析描述文件.md"};function i(t,s,r,c,b,u){return l(),a("div",null,[...s[0]||(s[0]=[p(`<h1 id="解析描述文件脚本" tabindex="-1">解析描述文件脚本 <a class="header-anchor" href="#解析描述文件脚本" aria-label="Permalink to &quot;解析描述文件脚本&quot;">​</a></h1><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>#!/bin/bash</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 获取当前目录下的所有 .ipa 文件</span></span>
<span class="line"><span>ipas=($(find . -name &quot;*.ipa&quot; -path &quot;./APP/*&quot;))</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 初始化一个变量以保存最早的过期日期</span></span>
<span class="line"><span>earliest_expiration_date=&quot;&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>earliest_left_days=0</span></span>
<span class="line"><span></span></span>
<span class="line"><span>calculate_remaining_days() {</span></span>
<span class="line"><span>    # 参数1: 描述文件的过期日期（示例，格式为&quot;Mon DD, YYYY at HH:MM:SS GMT+TZ&quot;，您需要替换为实际日期）</span></span>
<span class="line"><span>    expiration_date=$1</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    # 移除末尾的Z并将T替换为空格</span></span>
<span class="line"><span>    expiration_date=&quot;\${expiration_date%Z}&quot;</span></span>
<span class="line"><span>    expiration_date=&quot;\${expiration_date//T/ }&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    # 将描述文件的过期日期转换为时间戳</span></span>
<span class="line"><span>    expiration_timestamp=$(date -u -j -f &quot;%Y-%m-%d %H:%M:%S&quot; &quot;$expiration_date&quot; +%s)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    # 获取当前日期的时间戳</span></span>
<span class="line"><span>    current_timestamp=$(date +%s)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    # 计算剩余秒数</span></span>
<span class="line"><span>    remaining_seconds=$((expiration_timestamp - current_timestamp))</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    # 计算剩余天数</span></span>
<span class="line"><span>    remaining_days=$((remaining_seconds / 86400))</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    # 返回剩余天数</span></span>
<span class="line"><span>    echo $remaining_days</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span># 遍历每个 .ipa 文件</span></span>
<span class="line"><span>for ipa_file in &quot;\${ipas[@]}&quot;; do</span></span>
<span class="line"><span>    # 删除已存在的 Payload 文件夹</span></span>
<span class="line"><span>    rm -rf Payload</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    # 解压 .ipa 文件</span></span>
<span class="line"><span>    unzip -q &quot;$ipa_file&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    # 获取 .app 文件夹的名称</span></span>
<span class="line"><span>    app_folder=$(find Payload -type d -name &quot;*.app&quot; -print)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    if [ -n &quot;$app_folder&quot; ]; then</span></span>
<span class="line"><span>        # 提取 app 名称</span></span>
<span class="line"><span>        app_name=$(basename -s .app &quot;$app_folder&quot;)</span></span>
<span class="line"><span>    else</span></span>
<span class="line"><span>        app_name=&quot;N/A&quot;</span></span>
<span class="line"><span>    fi</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    # 初始化描述文件过期时间</span></span>
<span class="line"><span>    expired_time=&quot;N/A&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    html_content=&quot;&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    # 获取描述文件路径</span></span>
<span class="line"><span>    mobileprovision_files=$(find &quot;$app_folder&quot; -name &quot;embedded.mobileprovision&quot; -print)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    for mobileprovision_file in $mobileprovision_files; do</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        if [ -e &quot;$mobileprovision_file&quot; ]; then</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            # echo $(security cms -D -i &quot;$mobileprovision_file&quot;)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            # 提取描述文件中的过期时间</span></span>
<span class="line"><span>            expired_time=$(security cms -D -i &quot;$mobileprovision_file&quot; | grep -A1 ExpirationDate | tail -n 1 | cut -d &#39;&gt;&#39; -f 2 | cut -d &#39;&lt;&#39; -f 1)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            # 提取 App ID Name</span></span>
<span class="line"><span>            app_id_name=$(security cms -D -i &quot;$mobileprovision_file&quot; | grep -A1 &quot;Name&quot; | tail -n 1 | cut -d &#39;&gt;&#39; -f 2 | cut -d &#39;&lt;&#39; -f 1)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            # 提取 App ID</span></span>
<span class="line"><span>            app_id=$(security cms -D -i &quot;$mobileprovision_file&quot; | grep -A1 &quot;application-identifier&quot; | tail -n 1 | cut -d &#39;&gt;&#39; -f 2 | cut -d &#39;&lt;&#39; -f 1)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            # 提取 Group ID</span></span>
<span class="line"><span>            application_groups=$(/usr/libexec/PlistBuddy -c &quot;Print :Entitlements:com.apple.security.application-groups:0&quot; /dev/stdin &lt;&lt;&lt; $(security cms -D -i &quot;$mobileprovision_file&quot;))</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            # 提取 Team</span></span>
<span class="line"><span>            team=$(security cms -D -i &quot;$mobileprovision_file&quot; | grep -A1 &quot;TeamName&quot; | tail -n 1 | cut -d &#39;&gt;&#39; -f 2 | cut -d &#39;&lt;&#39; -f 1)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            # 提取 Platform</span></span>
<span class="line"><span>            platform=$(security cms -D -i &quot;$mobileprovision_file&quot; | grep -A1 &quot;Platform&quot; | tail -n 1 | cut -d &#39;&gt;&#39; -f 2 | cut -d &#39;&lt;&#39; -f 1)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            # 提取 UUID</span></span>
<span class="line"><span>            uuid=$(security cms -D -i &quot;$mobileprovision_file&quot; | grep -A1 &quot;UUID&quot; | tail -n 1 | cut -d &#39;&gt;&#39; -f 2 | cut -d &#39;&lt;&#39; -f 1)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            # 提取 Creation Date</span></span>
<span class="line"><span>            creation_date=$(security cms -D -i &quot;$mobileprovision_file&quot; | grep -A1 &quot;CreationDate&quot; | tail -n 1 | cut -d &#39;&gt;&#39; -f 2 | cut -d &#39;&lt;&#39; -f 1)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            # 提取 Expiration Date</span></span>
<span class="line"><span>            expiration_date=$(security cms -D -i &quot;$mobileprovision_file&quot; | grep -A1 &quot;ExpirationDate&quot; | tail -n 1 | cut -d &#39;&gt;&#39; -f 2 | cut -d &#39;&lt;&#39; -f 1)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            # 提取环境</span></span>
<span class="line"><span>            aps_environment=$(security cms -D -i &quot;$mobileprovision_file&quot; | grep -A1 &quot;aps-environment&quot; | tail -n 1 | cut -d &#39;&gt;&#39; -f 2 | cut -d &#39;&lt;&#39; -f 1)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            # 剩余天数</span></span>
<span class="line"><span>            left_days=$(calculate_remaining_days $expiration_date)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            # 检查left_days是否小于30，如果是，将css_style设置为设置红色文本颜色的CSS样式</span></span>
<span class="line"><span>            if [ $left_days -lt 30 ]; then</span></span>
<span class="line"><span>                css_style=&quot;color: red; text-align: center;&quot;</span></span>
<span class="line"><span>            else</span></span>
<span class="line"><span>                css_style=&quot;text-align: left;&quot;</span></span>
<span class="line"><span>            fi</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            # 检查是否是第一个描述文件或者过期时间更早</span></span>
<span class="line"><span>            if [ -z &quot;$earliest_expiration_date&quot; ] || [[ &quot;$expiration_date&quot; &lt; &quot;$earliest_expiration_date&quot; ]]; then</span></span>
<span class="line"><span>                earliest_expiration_date=&quot;$expiration_date&quot;</span></span>
<span class="line"><span>            fi</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            # 计算多个描述文件中最快过期的那一个</span></span>
<span class="line"><span>            earliest_left_days=$(calculate_remaining_days $earliest_expiration_date)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            echo $application_groups</span></span>
<span class="line"><span>            group_id=&#39;,&#39; read -ra group_array &lt;&lt;&lt; &quot;$application_groups&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>            html_content+=&quot;</span></span>
<span class="line"><span>            &lt;tr&gt;</span></span>
<span class="line"><span>                &lt;td style=\\&quot;$css_style\\&quot;&gt;$app_id&lt;/td&gt;</span></span>
<span class="line"><span>                &lt;td style=\\&quot;$css_style\\&quot;&gt;$application_groups&lt;/td&gt;</span></span>
<span class="line"><span>                &lt;td style=\\&quot;$css_style\\&quot;&gt;$aps_environment&lt;/td&gt;</span></span>
<span class="line"><span>                &lt;td style=\\&quot;$css_style\\&quot;&gt;$team&lt;/td&gt;</span></span>
<span class="line"><span>                &lt;td style=\\&quot;$css_style\\&quot;&gt;$creation_date&lt;/td&gt;</span></span>
<span class="line"><span>                &lt;td style=\\&quot;$css_style\\&quot;&gt;$expiration_date&lt;/td&gt;</span></span>
<span class="line"><span>                &lt;td style=\\&quot;$css_style\\&quot;&gt;&lt;span style=\\&quot;$css_style\\&quot;&gt;$left_days&lt;/span&gt;&lt;/td&gt;</span></span>
<span class="line"><span>            &lt;/tr&gt;</span></span>
<span class="line"><span>            &quot;</span></span>
<span class="line"><span>        fi</span></span>
<span class="line"><span>    done</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    # 删除解压的文件</span></span>
<span class="line"><span>    rm -r Payload</span></span>
<span class="line"><span>done</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 头部HTML</span></span>
<span class="line"><span>html_header=&quot;</span></span>
<span class="line"><span>&lt;!DOCTYPE html&gt;</span></span>
<span class="line"><span>&lt;html&gt;</span></span>
<span class="line"><span>&lt;head&gt;</span></span>
<span class="line"><span>    &lt;meta http-equiv=&#39;Content-Type&#39; content=&#39;text/html; charset=utf-8&#39; /&gt;</span></span>
<span class="line"><span>    &lt;title&gt;iOS App描述文件信息&lt;/title&gt;</span></span>
<span class="line"><span>&lt;/head&gt;</span></span>
<span class="line"><span>&lt;body&gt;</span></span>
<span class="line"><span>&lt;div id=&#39;container&#39;&gt;</span></span>
<span class="line"><span>    &lt;center&gt;</span></span>
<span class="line"><span>        &lt;h1&gt;$app_name 描述文件信息&lt;/h1&gt;</span></span>
<span class="line"><span>    &lt;/center&gt;</span></span>
<span class="line"><span>    &lt;div id=&#39;content&#39;&gt;</span></span>
<span class="line"><span>        &lt;table border=&#39;1&#39; cellpadding=&#39;2&#39; style=&#39;border-collapse:collapse;margin-top:10px&#39;&gt;</span></span>
<span class="line"><span>            &lt;tr&gt;</span></span>
<span class="line"><span>                &lt;th&gt;App ID&lt;/th&gt;</span></span>
<span class="line"><span>                &lt;th&gt;Group ID&lt;/th&gt;</span></span>
<span class="line"><span>                &lt;th&gt;Environment&lt;/th&gt;</span></span>
<span class="line"><span>                &lt;th&gt;Team&lt;/th&gt;</span></span>
<span class="line"><span>                &lt;th&gt;创建时间&lt;/th&gt;</span></span>
<span class="line"><span>                &lt;th&gt;过期时间&lt;/th&gt;</span></span>
<span class="line"><span>                &lt;th&gt;剩余天数&lt;/th&gt;</span></span>
<span class="line"><span>            &lt;/tr&gt;</span></span>
<span class="line"><span>&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 尾部HTML</span></span>
<span class="line"><span>html_footer=&quot;</span></span>
<span class="line"><span>        &lt;/table&gt;</span></span>
<span class="line"><span>    &lt;/div&gt;</span></span>
<span class="line"><span>&lt;/div&gt;</span></span>
<span class="line"><span>&lt;/body&gt;</span></span>
<span class="line"><span>&lt;/html&gt;</span></span>
<span class="line"><span>&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 添加HTML头部和尾部</span></span>
<span class="line"><span>html_output=&quot;\${html_header}\${html_content}\${html_footer}&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>echo $html_output</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 将HTML输出到文件或打印</span></span>
<span class="line"><span>echo  &quot;$html_output&quot; &gt;&quot;./APP/info.html&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 完成后显示输出文件</span></span>
<span class="line"><span># cat &quot;$output_file&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 清理输出文件</span></span>
<span class="line"><span># rm &quot;$output_file&quot;</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br><span class="line-number">31</span><br><span class="line-number">32</span><br><span class="line-number">33</span><br><span class="line-number">34</span><br><span class="line-number">35</span><br><span class="line-number">36</span><br><span class="line-number">37</span><br><span class="line-number">38</span><br><span class="line-number">39</span><br><span class="line-number">40</span><br><span class="line-number">41</span><br><span class="line-number">42</span><br><span class="line-number">43</span><br><span class="line-number">44</span><br><span class="line-number">45</span><br><span class="line-number">46</span><br><span class="line-number">47</span><br><span class="line-number">48</span><br><span class="line-number">49</span><br><span class="line-number">50</span><br><span class="line-number">51</span><br><span class="line-number">52</span><br><span class="line-number">53</span><br><span class="line-number">54</span><br><span class="line-number">55</span><br><span class="line-number">56</span><br><span class="line-number">57</span><br><span class="line-number">58</span><br><span class="line-number">59</span><br><span class="line-number">60</span><br><span class="line-number">61</span><br><span class="line-number">62</span><br><span class="line-number">63</span><br><span class="line-number">64</span><br><span class="line-number">65</span><br><span class="line-number">66</span><br><span class="line-number">67</span><br><span class="line-number">68</span><br><span class="line-number">69</span><br><span class="line-number">70</span><br><span class="line-number">71</span><br><span class="line-number">72</span><br><span class="line-number">73</span><br><span class="line-number">74</span><br><span class="line-number">75</span><br><span class="line-number">76</span><br><span class="line-number">77</span><br><span class="line-number">78</span><br><span class="line-number">79</span><br><span class="line-number">80</span><br><span class="line-number">81</span><br><span class="line-number">82</span><br><span class="line-number">83</span><br><span class="line-number">84</span><br><span class="line-number">85</span><br><span class="line-number">86</span><br><span class="line-number">87</span><br><span class="line-number">88</span><br><span class="line-number">89</span><br><span class="line-number">90</span><br><span class="line-number">91</span><br><span class="line-number">92</span><br><span class="line-number">93</span><br><span class="line-number">94</span><br><span class="line-number">95</span><br><span class="line-number">96</span><br><span class="line-number">97</span><br><span class="line-number">98</span><br><span class="line-number">99</span><br><span class="line-number">100</span><br><span class="line-number">101</span><br><span class="line-number">102</span><br><span class="line-number">103</span><br><span class="line-number">104</span><br><span class="line-number">105</span><br><span class="line-number">106</span><br><span class="line-number">107</span><br><span class="line-number">108</span><br><span class="line-number">109</span><br><span class="line-number">110</span><br><span class="line-number">111</span><br><span class="line-number">112</span><br><span class="line-number">113</span><br><span class="line-number">114</span><br><span class="line-number">115</span><br><span class="line-number">116</span><br><span class="line-number">117</span><br><span class="line-number">118</span><br><span class="line-number">119</span><br><span class="line-number">120</span><br><span class="line-number">121</span><br><span class="line-number">122</span><br><span class="line-number">123</span><br><span class="line-number">124</span><br><span class="line-number">125</span><br><span class="line-number">126</span><br><span class="line-number">127</span><br><span class="line-number">128</span><br><span class="line-number">129</span><br><span class="line-number">130</span><br><span class="line-number">131</span><br><span class="line-number">132</span><br><span class="line-number">133</span><br><span class="line-number">134</span><br><span class="line-number">135</span><br><span class="line-number">136</span><br><span class="line-number">137</span><br><span class="line-number">138</span><br><span class="line-number">139</span><br><span class="line-number">140</span><br><span class="line-number">141</span><br><span class="line-number">142</span><br><span class="line-number">143</span><br><span class="line-number">144</span><br><span class="line-number">145</span><br><span class="line-number">146</span><br><span class="line-number">147</span><br><span class="line-number">148</span><br><span class="line-number">149</span><br><span class="line-number">150</span><br><span class="line-number">151</span><br><span class="line-number">152</span><br><span class="line-number">153</span><br><span class="line-number">154</span><br><span class="line-number">155</span><br><span class="line-number">156</span><br><span class="line-number">157</span><br><span class="line-number">158</span><br><span class="line-number">159</span><br><span class="line-number">160</span><br><span class="line-number">161</span><br><span class="line-number">162</span><br><span class="line-number">163</span><br><span class="line-number">164</span><br><span class="line-number">165</span><br><span class="line-number">166</span><br><span class="line-number">167</span><br><span class="line-number">168</span><br><span class="line-number">169</span><br><span class="line-number">170</span><br><span class="line-number">171</span><br><span class="line-number">172</span><br><span class="line-number">173</span><br><span class="line-number">174</span><br><span class="line-number">175</span><br><span class="line-number">176</span><br><span class="line-number">177</span><br><span class="line-number">178</span><br><span class="line-number">179</span><br><span class="line-number">180</span><br><span class="line-number">181</span><br><span class="line-number">182</span><br><span class="line-number">183</span><br><span class="line-number">184</span><br></div></div>`,2)])])}const d=n(e,[["render",i]]);export{m as __pageData,d as default};
