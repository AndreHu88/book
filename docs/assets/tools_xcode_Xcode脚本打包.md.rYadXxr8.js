import{G as n,c as a,H as p,o as e}from"./chunks/framework.BQjMPO9S.js";const m=JSON.parse('{"title":"Xcode脚本打包","description":"","frontmatter":{},"headers":[{"level":2,"title":"Python版","slug":"python版","link":"#python版","children":[]},{"level":2,"title":"Shell版","slug":"shell版","link":"#shell版","children":[{"level":3,"title":"Fastlane工具","slug":"fastlane工具","link":"#fastlane工具","children":[]},{"level":3,"title":"Jenkins自动化工具","slug":"jenkins自动化工具","link":"#jenkins自动化工具","children":[]}]}],"relativePath":"tools/xcode/Xcode脚本打包.md","filePath":"tools/xcode/Xcode脚本打包.md","lastUpdated":1786379077000}'),l={name:"tools/xcode/Xcode脚本打包.md"};function i(r,s,c,b,t,u){return e(),a("div",null,[...s[0]||(s[0]=[p(`<h1 id="xcode脚本打包" tabindex="-1">Xcode脚本打包 <a class="header-anchor" href="#xcode脚本打包" aria-label="Permalink to &quot;Xcode脚本打包&quot;">​</a></h1><h2 id="python版" tabindex="-1">Python版 <a class="header-anchor" href="#python版" aria-label="Permalink to &quot;Python版&quot;">​</a></h2><p>打包并上传IPA包到蒲公英，然后发送邮件通知相关人员</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>import os</span></span>
<span class="line"><span>import datetime</span></span>
<span class="line"><span>import subprocess</span></span>
<span class="line"><span>import requests</span></span>
<span class="line"><span>import smtplib</span></span>
<span class="line"><span>from email.mime.multipart import MIMEMultipart</span></span>
<span class="line"><span>from email.mime.text import MIMEText</span></span>
<span class="line"><span>from email.mime.image import MIMEImage</span></span>
<span class="line"><span>from email.header import Header</span></span>
<span class="line"><span></span></span>
<span class="line"><span># config the build settings</span></span>
<span class="line"><span>CONFIGURATION = &#39;Release&#39;</span></span>
<span class="line"><span>SDK = &quot;iphoneos&quot;</span></span>
<span class="line"><span>WORKSPACE = &quot;TargetName.xcworkspace&quot;</span></span>
<span class="line"><span>TARGET = &quot;TargetName&quot;</span></span>
<span class="line"><span>SCHEME = &quot;TargetName&quot;</span></span>
<span class="line"><span>XCARCHIVE_NAME = TARGET + &#39;.xcarchive&#39;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>PROJECT_PATH = &#39;~/Desktop/code/TargetName&#39;</span></span>
<span class="line"><span>EXPORT_DIRECTORY = &#39;~/desktop/ipa/TargetName&#39;</span></span>
<span class="line"><span>APP_PATH = os.getcwd() + &#39;/build/&#39; + CONFIGURATION + &#39;-iphoneos&#39;</span></span>
<span class="line"><span>APP_FILE_NAME = APP_PATH + TARGET + &#39;.app&#39;</span></span>
<span class="line"><span>KEYCHAIN_PATH = &#39;~/Library/Keychains/login.keychain&#39;</span></span>
<span class="line"><span>KEYCHAIN_PWD = &#39;password&#39;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>EXPORT_APP_STORE_PLIST = &#39;AppStoreOptions.plist&#39;</span></span>
<span class="line"><span>EXPORT_ADHOC_PLIST = &#39;AdhocOptions.plist&#39;</span></span>
<span class="line"><span>PGYER_UPLOAD_URL = &quot;http://www.pgyer.com/apiv1/app/upload&quot;</span></span>
<span class="line"><span>DOWNLOAD_BASE_URL = &quot;http://www.pgyer.com&quot;</span></span>
<span class="line"><span>PGYER_API_KEY = &#39;&#39;</span></span>
<span class="line"><span>PGYER_USER_KEY = &#39;&#39;</span></span>
<span class="line"><span>PGYER_APP_KEY = &#39;&#39;</span></span>
<span class="line"><span>PGYER_APP_ID = &#39;&#39;</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 邮件相关</span></span>
<span class="line"><span>SENDER_EMAIL = &#39;xx@xx.com&#39;</span></span>
<span class="line"><span>RECEIVER_EMAIL = &#39;xx@xx.com&#39;</span></span>
<span class="line"><span>SENDER_EMAIL_AUTH_CODE = &#39;authCode&#39;</span></span>
<span class="line"><span>SMTP_SERVER = &#39;SMTP_SERVER&#39;</span></span>
<span class="line"><span>EMAIL_USER_NAME = &#39;EMAIL_USER_NAME&#39;</span></span>
<span class="line"><span>PGYER_DOWN_URL = &quot;https://www.pgyer.com/1Zfu&quot;</span></span>
<span class="line"><span>RECEIVER_EMAIL_MUTIPLE = [&#39;receiverEmail1&#39;, &#39;receiverEmail2&#39;, </span></span>
<span class="line"><span>&#39;receiverEmail3&#39;, </span></span>
<span class="line"><span>&#39;mreceiverEmail4&#39;]</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span># clean项目</span></span>
<span class="line"><span>def clean_project():</span></span>
<span class="line"><span>    print(&#39;clean project&#39;)</span></span>
<span class="line"><span>    os.system(&#39;cd %s; xcodebuild clean&#39; % PROJECT_PATH)</span></span>
<span class="line"><span>    show_notification(&#39;clean成功&#39;, &#39;正在运行clean方法&#39;)</span></span>
<span class="line"><span>    return</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span># build编译</span></span>
<span class="line"><span>def build_project():</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    archive_path = PROJECT_PATH + &#39;/build/&#39; + XCARCHIVE_NAME</span></span>
<span class="line"><span>    build_commond = &#39;cd %s; xcodebuild archive -workspace %s -scheme %s -sdk %s -configuration %s&#39; \\</span></span>
<span class="line"><span>                    &#39; -archivePath %s&#39; \\</span></span>
<span class="line"><span>                    % (PROJECT_PATH, WORKSPACE, SCHEME, SDK, CONFIGURATION, archive_path)</span></span>
<span class="line"><span>    print(build_commond)</span></span>
<span class="line"><span>    os.system(&#39;xcodebuild -list&#39;)</span></span>
<span class="line"><span>    os.system(build_commond)</span></span>
<span class="line"><span>    show_notification(&#39;正在编译中&#39;, &#39;别着急，正在编译&#39;)</span></span>
<span class="line"><span>    print(&#39;the path of xcarchive is %s&#39; % archive_path)</span></span>
<span class="line"><span>    archive_ipa(archive_path)</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span># 打包</span></span>
<span class="line"><span>def archive_ipa(archive_path):</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    current_date = datetime.datetime.now().strftime(&quot;%Y-%m-%d-%H:%M:%S&quot;)</span></span>
<span class="line"><span>    ipa_path = &#39;%s/%s-%s&#39; % (EXPORT_DIRECTORY, SCHEME, current_date)</span></span>
<span class="line"><span>    print(&quot;\\nexport ipa path is: &quot; + ipa_path)</span></span>
<span class="line"><span>    # 如果不存在文件夹，则创建</span></span>
<span class="line"><span>    if not os.path.isdir(ipa_path):</span></span>
<span class="line"><span>        os.system(&#39;mkdir %s&#39; % ipa_path)</span></span>
<span class="line"><span>    ipa_export_path = ipa_path + &#39;/&#39;</span></span>
<span class="line"><span>    # 设置打包类型</span></span>
<span class="line"><span>    export_option_plist = PROJECT_PATH + &quot;/TargetName/AppDelegate&quot; + EXPORT_ADHOC_PLIST</span></span>
<span class="line"><span>    print(&quot;adhoc export option plist is: &quot; + export_option_plist)</span></span>
<span class="line"><span>    archive_commmand = &#39;xcodebuild -exportArchive  -archivePath %s -exportPath %s -exportOptionsPlist %s&#39; \\</span></span>
<span class="line"><span>                       % (archive_path, ipa_export_path, export_option_plist)</span></span>
<span class="line"><span>    print(archive_commmand)</span></span>
<span class="line"><span>    show_notification(&#39;正在打包中&#39;, &#39;别着急，正在打包&#39;)</span></span>
<span class="line"><span>    os.system(archive_commmand)</span></span>
<span class="line"><span>    ipa_file_name = ipa_export_path + TARGET + &#39;.ipa&#39;</span></span>
<span class="line"><span>    print(&quot;ipa file name is &quot; + ipa_file_name)</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span>    # 删除archive文件</span></span>
<span class="line"><span>    archive_file_path = PROJECT_PATH + &quot;/build&quot;</span></span>
<span class="line"><span>    print(&quot;build archive file path is &quot; + archive_file_path)</span></span>
<span class="line"><span>    if os.path.isdir(archive_file_path) :</span></span>
<span class="line"><span>        os.remove(archive_file_path)</span></span>
<span class="line"><span>    upload_pgyer(ipa_file_name)</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span># 解析上传蒲公英的结果</span></span>
<span class="line"><span>def parser_upload_result(json_result):</span></span>
<span class="line"><span>    result_code = json_result[&#39;code&#39;]</span></span>
<span class="line"><span>    if result_code == 0:</span></span>
<span class="line"><span>        download_url = DOWNLOAD_BASE_URL + &quot;/&quot; + json_result[&#39;data&#39;][&#39;appShortcutUrl&#39;]</span></span>
<span class="line"><span>        print(&#39;upload success! url is %s&#39; % download_url)</span></span>
<span class="line"><span>    else:</span></span>
<span class="line"><span>        print(&#39;upload failed! Reason is %s&#39; % json_result[&#39;message&#39;])</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span># 上传到蒲公英</span></span>
<span class="line"><span>def upload_pgyer(ipa_path):</span></span>
<span class="line"><span>    ipa_path = os.path.expanduser(ipa_path)</span></span>
<span class="line"><span>    files = {&#39;file&#39;: open(ipa_path, &#39;rb&#39;)}</span></span>
<span class="line"><span>    headers = {&#39;enctype&#39;: &#39;multipart/form-data&#39;}</span></span>
<span class="line"><span>    paramater = {&#39;uKey&#39;: PGYER_USER_KEY, &#39;_api_key&#39;: PGYER_API_KEY}</span></span>
<span class="line"><span>    r = requests.post(PGYER_UPLOAD_URL, data=paramater, files=files, headers=headers)</span></span>
<span class="line"><span>    if r.status_code == 200:</span></span>
<span class="line"><span>        result = r.json()</span></span>
<span class="line"><span>        parser_upload_result(result)</span></span>
<span class="line"><span>        print(&quot;蒲公英上传成功了&quot;)</span></span>
<span class="line"><span>        show_notification(&quot;上传蒲公英&quot;,&quot;上传成功了&quot;)</span></span>
<span class="line"><span>        send_email()</span></span>
<span class="line"><span>    else:</span></span>
<span class="line"><span>        print(&#39;上传蒲公英出现了问题，errorcode = %s&#39; % r.status_code)</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span>def send_email() :</span></span>
<span class="line"><span>    # 设置smtplib所需的参数</span></span>
<span class="line"><span>    # 下面的发件人，收件人是用于邮件传输的。</span></span>
<span class="line"><span>    # receiver=&#39;XXX@126.com&#39;</span></span>
<span class="line"><span>    # 收件人为多个收件人</span></span>
<span class="line"><span>    receiver = [&#39;huyong229@163.com&#39;, &#39;229376483@qq.com&#39;]</span></span>
<span class="line"><span>    subject = &#39;smartOffice 版本更新（此邮件为脚本自动发送）&#39;</span></span>
<span class="line"><span>    # 通过Header对象编码的文本，包含utf-8编码信息和Base64编码信息。以下中文名测试ok</span></span>
<span class="line"><span>    # subject = &#39;中文标题&#39;</span></span>
<span class="line"><span>    # subject=Header(subject, &#39;utf-8&#39;).encode()</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    # 构造邮件对象MIMEMultipart对象</span></span>
<span class="line"><span>    # 下面的主题，发件人，收件人，日期是显示在邮件页面上的。</span></span>
<span class="line"><span>    msg = MIMEMultipart(&#39;mixed&#39;)</span></span>
<span class="line"><span>    msg[&#39;Subject&#39;] = subject</span></span>
<span class="line"><span>    msg[&#39;From&#39;] = &#39;%s &lt;%s&gt;&#39; %(SENDER_EMAIL, SENDER_EMAIL)</span></span>
<span class="line"><span>    # msg[&#39;From&#39;] = &quot;系统&quot;</span></span>
<span class="line"><span>    # msg[&#39;To&#39;] = &#39;XXX@126.com&#39;</span></span>
<span class="line"><span>    # 收件人为多个收件人,通过join将列表转换为以;为间隔的字符串</span></span>
<span class="line"><span>    msg[&#39;To&#39;] = &quot;;&quot;.join(RECEIVER_EMAIL_MUTIPLE)</span></span>
<span class="line"><span>    msg[&#39;Date&#39;]= datetime.datetime.now().strftime(&quot;%Y-%m-%d %H:%M&quot;)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    # 构造文字内容</span></span>
<span class="line"><span>    text = &quot;Hi All\\n\\n  APP发布了新版本了! 下载地址是: %s\\n &quot; %(PGYER_DOWN_URL)</span></span>
<span class="line"><span>    text += &quot;\\n\\n 请重新下载安装&quot;</span></span>
<span class="line"><span>    text += &#39;\\n\\n\\n\\n\\n\\n\\n 如需关闭此邮件提醒，请联系Jack Hu&#39;</span></span>
<span class="line"><span>    text_plain = MIMEText(text, &#39;plain&#39;, &#39;utf-8&#39;)</span></span>
<span class="line"><span>    msg.attach(text_plain)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    # 发送邮件</span></span>
<span class="line"><span>    smtp = smtplib.SMTP()</span></span>
<span class="line"><span>    smtp.connect(&#39;smtp.163.com&#39;)</span></span>
<span class="line"><span>    # 我们用set_debuglevel(1)就可以打印出和SMTP服务器交互的所有信息。</span></span>
<span class="line"><span>    smtp.set_debuglevel(1)</span></span>
<span class="line"><span>    smtp.login(EMAIL_USER_NAME, SENDER_EMAIL_AUTH_CODE)</span></span>
<span class="line"><span>    for email in RECEIVER_EMAIL_MUTIPLE:</span></span>
<span class="line"><span>        smtp.sendmail(SENDER_EMAIL, email, msg.as_string())</span></span>
<span class="line"><span>    smtp.quit()</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span># 获取权限</span></span>
<span class="line"><span>def allow_keychain():</span></span>
<span class="line"><span>    os.system(&quot;security unlock-keychain -p &#39;%s&#39; %s&quot; % (KEYCHAIN_PWD, KEYCHAIN_PATH))</span></span>
<span class="line"><span>    return</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Mac弹出系统通知</span></span>
<span class="line"><span>def show_notification(title, subtitle):</span></span>
<span class="line"><span>    notification = &quot;osascript -e &#39;display notification \\&quot;%s\\&quot; with title \\&quot;%s\\&quot;&#39;&quot; % (subtitle, title)</span></span>
<span class="line"><span>    print(notification)</span></span>
<span class="line"><span>    os.system(notification)</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span>def main():</span></span>
<span class="line"><span>    print(&quot;hello&quot;)</span></span>
<span class="line"><span>    allow_keychain()</span></span>
<span class="line"><span>    clean_project()</span></span>
<span class="line"><span>    build_project()</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span>if __name__ == &#39;__main__&#39;:</span></span>
<span class="line"><span>    main()</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br><span class="line-number">31</span><br><span class="line-number">32</span><br><span class="line-number">33</span><br><span class="line-number">34</span><br><span class="line-number">35</span><br><span class="line-number">36</span><br><span class="line-number">37</span><br><span class="line-number">38</span><br><span class="line-number">39</span><br><span class="line-number">40</span><br><span class="line-number">41</span><br><span class="line-number">42</span><br><span class="line-number">43</span><br><span class="line-number">44</span><br><span class="line-number">45</span><br><span class="line-number">46</span><br><span class="line-number">47</span><br><span class="line-number">48</span><br><span class="line-number">49</span><br><span class="line-number">50</span><br><span class="line-number">51</span><br><span class="line-number">52</span><br><span class="line-number">53</span><br><span class="line-number">54</span><br><span class="line-number">55</span><br><span class="line-number">56</span><br><span class="line-number">57</span><br><span class="line-number">58</span><br><span class="line-number">59</span><br><span class="line-number">60</span><br><span class="line-number">61</span><br><span class="line-number">62</span><br><span class="line-number">63</span><br><span class="line-number">64</span><br><span class="line-number">65</span><br><span class="line-number">66</span><br><span class="line-number">67</span><br><span class="line-number">68</span><br><span class="line-number">69</span><br><span class="line-number">70</span><br><span class="line-number">71</span><br><span class="line-number">72</span><br><span class="line-number">73</span><br><span class="line-number">74</span><br><span class="line-number">75</span><br><span class="line-number">76</span><br><span class="line-number">77</span><br><span class="line-number">78</span><br><span class="line-number">79</span><br><span class="line-number">80</span><br><span class="line-number">81</span><br><span class="line-number">82</span><br><span class="line-number">83</span><br><span class="line-number">84</span><br><span class="line-number">85</span><br><span class="line-number">86</span><br><span class="line-number">87</span><br><span class="line-number">88</span><br><span class="line-number">89</span><br><span class="line-number">90</span><br><span class="line-number">91</span><br><span class="line-number">92</span><br><span class="line-number">93</span><br><span class="line-number">94</span><br><span class="line-number">95</span><br><span class="line-number">96</span><br><span class="line-number">97</span><br><span class="line-number">98</span><br><span class="line-number">99</span><br><span class="line-number">100</span><br><span class="line-number">101</span><br><span class="line-number">102</span><br><span class="line-number">103</span><br><span class="line-number">104</span><br><span class="line-number">105</span><br><span class="line-number">106</span><br><span class="line-number">107</span><br><span class="line-number">108</span><br><span class="line-number">109</span><br><span class="line-number">110</span><br><span class="line-number">111</span><br><span class="line-number">112</span><br><span class="line-number">113</span><br><span class="line-number">114</span><br><span class="line-number">115</span><br><span class="line-number">116</span><br><span class="line-number">117</span><br><span class="line-number">118</span><br><span class="line-number">119</span><br><span class="line-number">120</span><br><span class="line-number">121</span><br><span class="line-number">122</span><br><span class="line-number">123</span><br><span class="line-number">124</span><br><span class="line-number">125</span><br><span class="line-number">126</span><br><span class="line-number">127</span><br><span class="line-number">128</span><br><span class="line-number">129</span><br><span class="line-number">130</span><br><span class="line-number">131</span><br><span class="line-number">132</span><br><span class="line-number">133</span><br><span class="line-number">134</span><br><span class="line-number">135</span><br><span class="line-number">136</span><br><span class="line-number">137</span><br><span class="line-number">138</span><br><span class="line-number">139</span><br><span class="line-number">140</span><br><span class="line-number">141</span><br><span class="line-number">142</span><br><span class="line-number">143</span><br><span class="line-number">144</span><br><span class="line-number">145</span><br><span class="line-number">146</span><br><span class="line-number">147</span><br><span class="line-number">148</span><br><span class="line-number">149</span><br><span class="line-number">150</span><br><span class="line-number">151</span><br><span class="line-number">152</span><br><span class="line-number">153</span><br><span class="line-number">154</span><br><span class="line-number">155</span><br><span class="line-number">156</span><br><span class="line-number">157</span><br><span class="line-number">158</span><br><span class="line-number">159</span><br><span class="line-number">160</span><br><span class="line-number">161</span><br><span class="line-number">162</span><br><span class="line-number">163</span><br><span class="line-number">164</span><br><span class="line-number">165</span><br><span class="line-number">166</span><br><span class="line-number">167</span><br><span class="line-number">168</span><br><span class="line-number">169</span><br><span class="line-number">170</span><br><span class="line-number">171</span><br><span class="line-number">172</span><br><span class="line-number">173</span><br><span class="line-number">174</span><br><span class="line-number">175</span><br><span class="line-number">176</span><br><span class="line-number">177</span><br><span class="line-number">178</span><br><span class="line-number">179</span><br><span class="line-number">180</span><br><span class="line-number">181</span><br><span class="line-number">182</span><br><span class="line-number">183</span><br><span class="line-number">184</span><br><span class="line-number">185</span><br><span class="line-number">186</span><br><span class="line-number">187</span><br></div></div><h2 id="shell版" tabindex="-1">Shell版 <a class="header-anchor" href="#shell版" aria-label="Permalink to &quot;Shell版&quot;">​</a></h2><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>#!/bin/sh</span></span>
<span class="line"><span>export LANG=en_US.UTF-8</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 1.设置配置标识,编译环境(根据需要自行填写 release ｜ debug )</span></span>
<span class="line"><span>configuration=&quot;debug&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 工程名(根据项目自行填写)</span></span>
<span class="line"><span>APP_NAME=&quot;TargetName&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span># TARGET名称（根据项目自行填写）</span></span>
<span class="line"><span>TARGET_NAME=&quot;TargetName&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span># ipa前缀（根据项目自行填写）</span></span>
<span class="line"><span>IPA_NAME=&quot;xx&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 工程根目录#工程源码目录(这里的\${WORKSPACE}是jenkins的内置变量表示(jenkins job的路径):/Users/plz/.jenkins/workspace/TestDome/)</span></span>
<span class="line"><span># \${WORKSPACE}/TestDome/ 中的TestDome根据你的项目自行修改</span></span>
<span class="line"><span>CODE_PATH=&quot;\${WORKSPACE}/\${TARGET_NAME}&quot;</span></span>
<span class="line"><span>echo &quot;-------------- CODE_PATH: \${CODE_PATH}&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span># info.plist路径</span></span>
<span class="line"><span>project_infoplist_path= &quot;\${CODE_PATH}/\${TARGET_NAME}/Info.plist&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 取版本号</span></span>
<span class="line"><span>bundleShortVersion= $(/usr/libexec/PlistBuddy -c &quot;print CFBundleShortVersionString&quot; &quot;\${project_infoplist_path}&quot;)</span></span>
<span class="line"><span># bundleVersion= $(/usr/libexec/PlistBuddy -c &quot;print CFBundleVersion&quot; &quot;\${project_infoplist_path}&quot;)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>echo &quot;------- info plist path : \${project_infoplist_path}&quot;</span></span>
<span class="line"><span>echo &quot;------- bundleShortVersion : \${bundleShortVersion}&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 日期</span></span>
<span class="line"><span>DATE=$(date +%Y%m%d-%H-%M-%S)</span></span>
<span class="line"><span># 工程文件路径</span></span>
<span class="line"><span>ARCHIVE_NAME=&quot;\${APP_NAME}_\${DATE}.xcarchive&quot;</span></span>
<span class="line"><span># 存放ipa的文件夹名称（根据自己的喜好自行修改）</span></span>
<span class="line"><span>IPANAME=&quot;\${IPA_NAME}_IPA&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 要上传的ipa文件路径 \${username} 需要换成自己的用户名</span></span>
<span class="line"><span>ROOT_PATH=&quot;/Users/\${username}/Desktop/Jenkins&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>ARCHIVE_PATH=&quot;\${ROOT_PATH}/Archive/\${ARCHIVE_NAME}&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>IPA_PATH=&quot;\${ROOT_PATH}/Export/\${IPANAME}&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>echo &quot;-------------- ARCHIVE_PATH: \${ARCHIVE_PATH}&quot;</span></span>
<span class="line"><span>echo &quot;-------------- IPA_PATH: \${IPA_PATH}&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span># 导包方式(这里需要根据需要手动配置:AdHoc/AppStore/Enterprise/Development)</span></span>
<span class="line"><span>EXPORT_METHOD=&quot;AdHoc&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 导包方式配置文件路径(这里需要手动创建对应的XXXExportOptionsPlist.plist文件，并将文件复制到根目录下[我这里在源项目的根目录下又新建了ExportPlist文件夹专门放ExportPlist文件])</span></span>
<span class="line"><span>if test &quot;$EXPORT_METHOD&quot; = &quot;AdHoc&quot;; then</span></span>
<span class="line"><span>    EXPORT_METHOD_PLIST_PATH=\${CODE_PATH}/ExportOptions.plist</span></span>
<span class="line"><span>elif test &quot;$EXPORT_METHOD&quot; = &quot;AppStore&quot;; then</span></span>
<span class="line"><span>    EXPORT_METHOD_PLIST_PATH=\${CODE_PATH}/ExportOptions/AppStoreExportOptios.plist</span></span>
<span class="line"><span>elif test &quot;$EXPORT_METHOD&quot; = &quot;Enterprise&quot;; then</span></span>
<span class="line"><span>    EXPORT_METHOD_PLIST_PATH=\${CODE_PATH}/ExportOptions/EnterpriseExportOptions.plist</span></span>
<span class="line"><span>else</span></span>
<span class="line"><span>    EXPORT_METHOD_PLIST_PATH=\${CODE_PATH}/ExportOptions/DevelopmentExportOptions.plist</span></span>
<span class="line"><span>fi</span></span>
<span class="line"><span></span></span>
<span class="line"><span>echo &quot;-------------- EXPORT_METHOD_PLIST_PATH: \${EXPORT_METHOD_PLIST_PATH}&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 指ipa定输出文件夹,如果有删除后再创建，如果没有就直接创建</span></span>
<span class="line"><span>if test -d \${IPA_PATH}; then</span></span>
<span class="line"><span>    &quot;-------------- 删除:IPA Path : \${IPA_PATH}&quot;</span></span>
<span class="line"><span>    rm -rf \${IPA_PATH}</span></span>
<span class="line"><span>    mkdir \${IPA_PATH}</span></span>
<span class="line"><span>    &quot;-------------- 创建:IPA Path : \${IPA_PATH}&quot;</span></span>
<span class="line"><span>else</span></span>
<span class="line"><span>    mkdir -pv \${IPA_PATH}</span></span>
<span class="line"><span>    &quot;-------------- 创建:IPA Path : \${IPA_PATH}&quot;</span></span>
<span class="line"><span>fi</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 进入工程源码根目录</span></span>
<span class="line"><span>cd &quot;\${CODE_PATH}&quot;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>echo &quot;-------------- 安装Pod Code Path: \${CODE_PATH}&quot;</span></span>
<span class="line"><span># 执行pod</span></span>
<span class="line"><span>pod install --verbose --no-repo-update</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#mkdir -p build</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 清除工程</span></span>
<span class="line"><span>echo &quot;-------------- Clean项目 执行Shell: xcodebuild clean -workspace \${APP_NAME}.xcworkspace -scheme \${APP_NAME} -configuration \${configuration}&quot;</span></span>
<span class="line"><span>xcodebuild clean -workspace \${APP_NAME}.xcworkspace -scheme \${APP_NAME} -configuration \${configuration}</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 将app打包成xcarchive格式文件</span></span>
<span class="line"><span>echo &quot;-------------- archive项目 执行Shell: xcodebuild archive -workspace \${APP_NAME}.xcworkspace -scheme \${APP_NAME} -configuration \${configuration} -archivePath \${ARCHIVE_PATH}&quot;</span></span>
<span class="line"><span>xcodebuild archive -workspace \${APP_NAME}.xcworkspace -scheme \${APP_NAME} -configuration \${configuration} -archivePath \${ARCHIVE_PATH}</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 将xcarchive格式文件打包成ipa</span></span>
<span class="line"><span>echo &quot;-------------- 导出ipa包 执行Shell: xcodebuild -exportArchive -archivePath \${ARCHIVE_PATH} -exportPath &quot;\${IPA_PATH}&quot; -exportOptionsPlist \${EXPORT_METHOD_PLIST_PATH} -allowProvisioningUpdates&quot;</span></span>
<span class="line"><span>xcodebuild -exportArchive -archivePath \${ARCHIVE_PATH} -exportPath &quot;\${IPA_PATH}&quot; -exportOptionsPlist \${EXPORT_METHOD_PLIST_PATH} -allowProvisioningUpdates</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 删除工程文件</span></span>
<span class="line"><span># echo &quot;+++++++++删除工程文件+++++++++&quot;</span></span>
<span class="line"><span># rm -rf $ARCHIVE_PATH</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br><span class="line-number">31</span><br><span class="line-number">32</span><br><span class="line-number">33</span><br><span class="line-number">34</span><br><span class="line-number">35</span><br><span class="line-number">36</span><br><span class="line-number">37</span><br><span class="line-number">38</span><br><span class="line-number">39</span><br><span class="line-number">40</span><br><span class="line-number">41</span><br><span class="line-number">42</span><br><span class="line-number">43</span><br><span class="line-number">44</span><br><span class="line-number">45</span><br><span class="line-number">46</span><br><span class="line-number">47</span><br><span class="line-number">48</span><br><span class="line-number">49</span><br><span class="line-number">50</span><br><span class="line-number">51</span><br><span class="line-number">52</span><br><span class="line-number">53</span><br><span class="line-number">54</span><br><span class="line-number">55</span><br><span class="line-number">56</span><br><span class="line-number">57</span><br><span class="line-number">58</span><br><span class="line-number">59</span><br><span class="line-number">60</span><br><span class="line-number">61</span><br><span class="line-number">62</span><br><span class="line-number">63</span><br><span class="line-number">64</span><br><span class="line-number">65</span><br><span class="line-number">66</span><br><span class="line-number">67</span><br><span class="line-number">68</span><br><span class="line-number">69</span><br><span class="line-number">70</span><br><span class="line-number">71</span><br><span class="line-number">72</span><br><span class="line-number">73</span><br><span class="line-number">74</span><br><span class="line-number">75</span><br><span class="line-number">76</span><br><span class="line-number">77</span><br><span class="line-number">78</span><br><span class="line-number">79</span><br><span class="line-number">80</span><br><span class="line-number">81</span><br><span class="line-number">82</span><br><span class="line-number">83</span><br><span class="line-number">84</span><br><span class="line-number">85</span><br><span class="line-number">86</span><br><span class="line-number">87</span><br><span class="line-number">88</span><br><span class="line-number">89</span><br><span class="line-number">90</span><br><span class="line-number">91</span><br><span class="line-number">92</span><br><span class="line-number">93</span><br><span class="line-number">94</span><br><span class="line-number">95</span><br><span class="line-number">96</span><br><span class="line-number">97</span><br><span class="line-number">98</span><br><span class="line-number">99</span><br></div></div><h3 id="fastlane工具" tabindex="-1">Fastlane工具 <a class="header-anchor" href="#fastlane工具" aria-label="Permalink to &quot;Fastlane工具&quot;">​</a></h3><h3 id="jenkins自动化工具" tabindex="-1">Jenkins自动化工具 <a class="header-anchor" href="#jenkins自动化工具" aria-label="Permalink to &quot;Jenkins自动化工具&quot;">​</a></h3>`,8)])])}const _=n(l,[["render",i]]);export{m as __pageData,_ as default};
