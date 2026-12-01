import{G as s,c as a,H as e,o as p}from"./chunks/framework.BQjMPO9S.js";const m=JSON.parse('{"title":"WKWebView总结","description":"","frontmatter":{},"headers":[{"level":2,"title":"WKNavigationDelegate方法","slug":"wknavigationdelegate方法","link":"#wknavigationdelegate方法","children":[]},{"level":2,"title":"WKUIDelegate主要方法","slug":"wkuidelegate主要方法","link":"#wkuidelegate主要方法","children":[]},{"level":2,"title":"原生如何和JS交互","slug":"原生如何和js交互","link":"#原生如何和js交互","children":[{"level":3,"title":"OC调用JS的方法","slug":"oc调用js的方法","link":"#oc调用js的方法","children":[]},{"level":3,"title":"JS调用OC的方法","slug":"js调用oc的方法","link":"#js调用oc的方法","children":[]}]}],"relativePath":"development/ios/notes/iOS和H5的交互.md","filePath":"development/ios/notes/iOS和H5的交互.md","lastUpdated":1786379077000}'),l={name:"development/ios/notes/iOS和H5的交互.md"};function i(r,n,c,t,b,o){return p(),a("div",null,[...n[0]||(n[0]=[e(`<h1 id="wkwebview总结" tabindex="-1">WKWebView总结 <a class="header-anchor" href="#wkwebview总结" aria-label="Permalink to &quot;WKWebView总结&quot;">​</a></h1><p>WKWebView提供了三个协议</p><ul><li>WKNavigationDelegate: 提供了追踪主窗口网页加载过程和判断主窗口和子窗口是否进行页面加载新页面的相关方法。</li><li>WKUIDelegate: 处理JS脚本，确认框，警告框等。</li><li>WKScriptMessageHandler: 提供从网页中收消息的回调方法。</li></ul><h2 id="wknavigationdelegate方法" tabindex="-1">WKNavigationDelegate方法 <a class="header-anchor" href="#wknavigationdelegate方法" aria-label="Permalink to &quot;WKNavigationDelegate方法&quot;">​</a></h2><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>#pragma mark- WKNavigationDelegate</span></span>
<span class="line"><span>/*</span></span>
<span class="line"><span> WKNavigationDelegate主要处理一些跳转、加载处理操作</span></span>
<span class="line"><span> */</span></span>
<span class="line"><span></span></span>
<span class="line"><span>//页面开始加载时调用</span></span>
<span class="line"><span>- (void)webView:(WKWebView *)webView didStartProvisionalNavigation:(WKNavigation *)navigation {</span></span>
<span class="line"><span>    NSLog(@&quot;----页面开始加载&quot;);</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>//当内容开始返回时调用</span></span>
<span class="line"><span>- (void)webView:(WKWebView *)webView didCommitNavigation:(WKNavigation *)navigation {</span></span>
<span class="line"><span>    NSLog(@&quot;----页面返回内容&quot;);</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>//页面加载完成时调用</span></span>
<span class="line"><span>- (void)webView:(WKWebView *)webView didFinishNavigation:(WKNavigation *)navigation {</span></span>
<span class="line"><span>    NSLog(@&quot;----页面加载完成&quot;);</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>//页面加载失败时调用</span></span>
<span class="line"><span>- (void)webView:(WKWebView *)webView didFailNavigation:(WKNavigation *)navigation withError:(NSError *)error {</span></span>
<span class="line"><span>    NSLog(@&quot;----页面加载失败&quot;);</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>//接收到服务器跳转请求之后调用</span></span>
<span class="line"><span>- (void)webView:(WKWebView *)webView didReceiveServerRedirectForProvisionalNavigation:(WKNavigation *)navigation {</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    NSLog(@&quot;----接收到服务器跳转请求之后调用&quot;);</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>//在收到响应后，决定是否跳转</span></span>
<span class="line"><span>-(void)webView:(WKWebView *)webView decidePolicyForNavigationResponse:(WKNavigationResponse *)navigationResponse decisionHandler:(void (^)(WKNavigationResponsePolicy))decisionHandler {</span></span>
<span class="line"><span>     NSLog(@&quot;%@&quot;,navigationResponse.response.URL.absoluteString);</span></span>
<span class="line"><span>    //允许跳转</span></span>
<span class="line"><span>    decisionHandler(WKNavigationResponsePolicyAllow);</span></span>
<span class="line"><span>    //不允许跳转</span></span>
<span class="line"><span>    //decisionHandler(WKNavigationResponsePolicyCancel);</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span>//在发送请求之前，决定是否跳转</span></span>
<span class="line"><span>- (void)webView:(WKWebView *)webView decidePolicyForNavigationAction:(WKNavigationAction *)navigationAction decisionHandler:(void (^)(WKNavigationActionPolicy))decisionHandler {</span></span>
<span class="line"><span>    NSLog(@&quot;%@&quot;,navigationAction.request.URL.absoluteString);</span></span>
<span class="line"><span>    //允许跳转</span></span>
<span class="line"><span>    decisionHandler(WKNavigationActionPolicyAllow);</span></span>
<span class="line"><span>    //不允许跳转</span></span>
<span class="line"><span>    //decisionHandler(WKNavigationActionPolicyCancel);</span></span>
<span class="line"><span>}</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br><span class="line-number">31</span><br><span class="line-number">32</span><br><span class="line-number">33</span><br><span class="line-number">34</span><br><span class="line-number">35</span><br><span class="line-number">36</span><br><span class="line-number">37</span><br><span class="line-number">38</span><br><span class="line-number">39</span><br><span class="line-number">40</span><br><span class="line-number">41</span><br><span class="line-number">42</span><br><span class="line-number">43</span><br><span class="line-number">44</span><br><span class="line-number">45</span><br><span class="line-number">46</span><br><span class="line-number">47</span><br><span class="line-number">48</span><br><span class="line-number">49</span><br></div></div><h2 id="wkuidelegate主要方法" tabindex="-1">WKUIDelegate主要方法 <a class="header-anchor" href="#wkuidelegate主要方法" aria-label="Permalink to &quot;WKUIDelegate主要方法&quot;">​</a></h2><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>#pragma mark - WKUIDelegate</span></span>
<span class="line"><span></span></span>
<span class="line"><span>// WKUIDelegate是web界面中有弹出警告框时调用这个代理方法,主要是用来处理使用系统的弹框来替换JS中的一些弹框的,比如: 警告框, 选择框, 输入框等</span></span>
<span class="line"><span>/**</span></span>
<span class="line"><span> webView中弹出警告框时调用, 只能有一个按钮</span></span>
<span class="line"><span> @param webView webView</span></span>
<span class="line"><span> @param message 提示信息</span></span>
<span class="line"><span> @param frame 可用于区分哪个窗口调用的</span></span>
<span class="line"><span> @param completionHandler 警告框消失的时候调用, 回调给JS</span></span>
<span class="line"><span> */</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- (void)webView:(WKWebView *)webView runJavaScriptAlertPanelWithMessage:(NSString *)message initiatedByFrame:(WKFrameInfo *)frame completionHandler:(void (^)(void))completionHandler {</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    UIAlertController *alert = [UIAlertController alertControllerWithTitle:@&quot;温馨提示&quot; message:message preferredStyle:UIAlertControllerStyleAlert];</span></span>
<span class="line"><span>    [alert addAction:[UIAlertAction actionWithTitle:@&quot;确定&quot; style:UIAlertActionStyleCancel handler:nil]];</span></span>
<span class="line"><span>    [self presentViewController:alert animated:YES completion:nil];</span></span>
<span class="line"><span>    completionHandler();</span></span>
<span class="line"><span></span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>/** 对应js的confirm方法</span></span>
<span class="line"><span> webView中弹出选择框时调用, 两个按钮</span></span>
<span class="line"><span> @param webView webView description</span></span>
<span class="line"><span> @param message 提示信息</span></span>
<span class="line"><span> @param frame 可用于区分哪个窗口调用的</span></span>
<span class="line"><span> @param completionHandler 确认框消失的时候调用, 回调给JS, 参数为选择结果: YES or NO</span></span>
<span class="line"><span> */</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- (void)webView:(WKWebView *)webView runJavaScriptConfirmPanelWithMessage:(NSString *)message initiatedByFrame:(WKFrameInfo *)frame completionHandler:(void (^)(BOOL))completionHandler {</span></span>
<span class="line"><span></span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>// JavaScript调用prompt方法后回调的方法 prompt是js中的输入框 需要在block中把用户输入的信息传入</span></span>
<span class="line"><span></span></span>
<span class="line"><span>/** 对应js的prompt方法</span></span>
<span class="line"><span> webView中弹出输入框时调用, 两个按钮 和 一个输入框</span></span>
<span class="line"><span></span></span>
<span class="line"><span> @param webView webView description</span></span>
<span class="line"><span> @param prompt 提示信息</span></span>
<span class="line"><span> @param defaultText 默认提示文本</span></span>
<span class="line"><span> @param frame 可用于区分哪个窗口调用的</span></span>
<span class="line"><span> @param completionHandler 输入框消失的时候调用, 回调给JS, 参数为输入的内容</span></span>
<span class="line"><span> */</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- (void)webView:(WKWebView *)webView runJavaScriptTextInputPanelWithPrompt:(NSString *)prompt defaultText:(NSString *)defaultText initiatedByFrame:(WKFrameInfo *)frame completionHandler:(void (^)(NSString * _Nullable))completionHandler {</span></span>
<span class="line"><span></span></span>
<span class="line"><span>       UIAlertController *alert = [UIAlertController alertControllerWithTitle:@&quot;请输入&quot; message:prompt preferredStyle:(UIAlertControllerStyleAlert)];</span></span>
<span class="line"><span>       [alert addTextFieldWithConfigurationHandler:^(UITextField * _Nonnull textField) {</span></span>
<span class="line"><span>       textField.placeholder = @&quot;请输入&quot;;</span></span>
<span class="line"><span>       }];</span></span>
<span class="line"><span>       UIAlertAction *ok = [UIAlertAction actionWithTitle:@&quot;确定&quot; style:(UIAlertActionStyleDefault) handler:^(UIAlertAction * _Nonnull action) {</span></span>
<span class="line"><span>       UITextField *tf = [alert.textFields firstObject];</span></span>
<span class="line"><span>       completionHandler(tf.text);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>       }];</span></span>
<span class="line"><span>       UIAlertAction *cancel = [UIAlertAction actionWithTitle:@&quot;取消&quot; style:(UIAlertActionStyleCancel) handler:^(UIAlertAction * _Nonnull action) {</span></span>
<span class="line"><span>       completionHandler(defaultText);</span></span>
<span class="line"><span>       }];</span></span>
<span class="line"><span>       [alert addAction:ok];</span></span>
<span class="line"><span>       [alert addAction:cancel];</span></span>
<span class="line"><span>       [self presentViewController:alert animated:YES completion:nil];</span></span>
<span class="line"><span>}</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br><span class="line-number">31</span><br><span class="line-number">32</span><br><span class="line-number">33</span><br><span class="line-number">34</span><br><span class="line-number">35</span><br><span class="line-number">36</span><br><span class="line-number">37</span><br><span class="line-number">38</span><br><span class="line-number">39</span><br><span class="line-number">40</span><br><span class="line-number">41</span><br><span class="line-number">42</span><br><span class="line-number">43</span><br><span class="line-number">44</span><br><span class="line-number">45</span><br><span class="line-number">46</span><br><span class="line-number">47</span><br><span class="line-number">48</span><br><span class="line-number">49</span><br><span class="line-number">50</span><br><span class="line-number">51</span><br><span class="line-number">52</span><br><span class="line-number">53</span><br><span class="line-number">54</span><br><span class="line-number">55</span><br><span class="line-number">56</span><br><span class="line-number">57</span><br><span class="line-number">58</span><br><span class="line-number">59</span><br><span class="line-number">60</span><br><span class="line-number">61</span><br><span class="line-number">62</span><br></div></div><h2 id="原生如何和js交互" tabindex="-1">原生如何和JS交互 <a class="header-anchor" href="#原生如何和js交互" aria-label="Permalink to &quot;原生如何和JS交互&quot;">​</a></h2><h3 id="oc调用js的方法" tabindex="-1">OC调用JS的方法 <a class="header-anchor" href="#oc调用js的方法" aria-label="Permalink to &quot;OC调用JS的方法&quot;">​</a></h3><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>//原生回调JS</span></span>
<span class="line"><span>[self.webView evaluateJavaScript:@&quot;nativeCallbackJscMothod(&#39;%@&#39;)&quot; completionHandler:^(**id** **_Nullable** s, NSError * **_Nullable** error) {</span></span>
<span class="line"><span>      NSLog(@&quot;执行完成啦&quot;);</span></span>
<span class="line"><span>}];</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br></div></div><h3 id="js调用oc的方法" tabindex="-1">JS调用OC的方法 <a class="header-anchor" href="#js调用oc的方法" aria-label="Permalink to &quot;JS调用OC的方法&quot;">​</a></h3><ul><li>OC需要注册js的方法名</li></ul><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span> // 注册方法</span></span>
<span class="line"><span>WKUserContentController *userContentController = [[WKUserContentController alloc] init];</span></span>
<span class="line"><span>// 注册一个js方法(要记的remove)</span></span>
<span class="line"><span>[userContentController addScriptMessageHandler:self name: @&quot;methodName&quot;];</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br></div></div><ul><li>js调用OC方法</li></ul><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>function method (param) {</span></span>
<span class="line"><span></span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>// 点击触发</span></span>
<span class="line"><span>function btnClick () {</span></span>
<span class="line"><span>    window.webkit.messageHandlers.methodName.postMessage([param1, param2])</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>function btnClick2() {</span></span>
<span class="line"><span>    window.webkit.messageHandlers.methodName.postMessage(null)</span></span>
<span class="line"><span>}</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br></div></div>`,15)])])}const d=s(l,[["render",i]]);export{m as __pageData,d as default};
