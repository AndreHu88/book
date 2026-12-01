import{G as n,c as a,H as e,o as p}from"./chunks/framework.BQjMPO9S.js";const d=JSON.parse('{"title":"工欲善其事必先利其器之Xcode","description":"","frontmatter":{},"headers":[{"level":2,"title":"代码仓库","slug":"代码仓库","link":"#代码仓库","children":[]},{"level":2,"title":"代码块","slug":"代码块","link":"#代码块","children":[{"level":3,"title":"FileTemplate文件模板","slug":"filetemplate文件模板","link":"#filetemplate文件模板","children":[{"level":4,"title":"OC Extension","slug":"oc-extension","link":"#oc-extension","children":[]},{"level":4,"title":"Swift Extension","slug":"swift-extension","link":"#swift-extension","children":[]},{"level":4,"title":"Utils","slug":"utils","link":"#utils","children":[]}]}]}],"relativePath":"tools/xcode/工欲善其事必先利其器之Xcode.md","filePath":"tools/xcode/工欲善其事必先利其器之Xcode.md","lastUpdated":1786379077000}'),l={name:"tools/xcode/工欲善其事必先利其器之Xcode.md"};function i(r,s,t,c,o,b){return p(),a("div",null,[...s[0]||(s[0]=[e(`<h1 id="工欲善其事必先利其器之xcode" tabindex="-1">工欲善其事必先利其器之Xcode <a class="header-anchor" href="#工欲善其事必先利其器之xcode" aria-label="Permalink to &quot;工欲善其事必先利其器之Xcode&quot;">​</a></h1><p>再开始编程之前， 先把我们的编辑器工具做下自定义的处理，可以大幅提高我们的效率</p><h2 id="代码仓库" tabindex="-1">代码仓库 <a class="header-anchor" href="#代码仓库" aria-label="Permalink to &quot;代码仓库&quot;">​</a></h2><p><a href="https://github.com/AndreHu88/XcodeTools" target="_blank" rel="noreferrer">代码仓库地址</a></p><h2 id="代码块" tabindex="-1">代码块 <a class="header-anchor" href="#代码块" aria-label="Permalink to &quot;代码块&quot;">​</a></h2><blockquote><p>Code Snippet是Xcode中的代码块，可以将一些常用的代码添加为Snippet</p></blockquote><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>[_tableView registerClass:[&lt;#name#&gt; class] forCellReuseIdentifier:NSStringFromClass([&lt;#name#&gt; class])];</span></span>
<span class="line"><span></span></span>
<span class="line"><span>@property (nonatomic, copy) &lt;#returnType#&gt;(^&lt;#blockName#&gt;)(&lt;#arguments#&gt;);</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br></div></div><p>常用的高频代码等等</p><p>Xcode的Snippet 的目录 <code>~/Library/Developer/Xcode/UserData/CodeSnippets</code></p><p>将Clone下来的项目中的Code Snippet中的文件拖入 <code>~/Library/Developer/Xcode/UserData/CodeSnippets</code>中即可</p><h3 id="filetemplate文件模板" tabindex="-1">FileTemplate文件模板 <a class="header-anchor" href="#filetemplate文件模板" aria-label="Permalink to &quot;FileTemplate文件模板&quot;">​</a></h3><p>可以自定义我们新建文件的模板，使我们的文件可以快速初始化成我们固定的模板</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>#pragma mark - Life cycle</span></span>
<span class="line"><span>- (void)dealloc {</span></span>
<span class="line"><span>    NSLog(@&quot;%@ - dealloc&quot;, NSStringFromClass([self class]));</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- (void)viewDidLoad {</span></span>
<span class="line"><span>    </span></span>
<span class="line"><span>    [super viewDidLoad];</span></span>
<span class="line"><span>    self.title = @&quot;&lt;#title#&gt;&quot;;</span></span>
<span class="line"><span>    [self setupSubViews];</span></span>
<span class="line"><span>    [self setupViewLayouts];</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- (void)viewWillAppear:(BOOL)animated {</span></span>
<span class="line"><span>    [super viewWillAppear:animated];</span></span>
<span class="line"><span>     </span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- (void)viewWillDisappear:(BOOL)animated {</span></span>
<span class="line"><span>    [super viewWillDisappear:animated];</span></span>
<span class="line"><span>     </span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- (void)setupSubViews {</span></span>
<span class="line"><span>    </span></span>
<span class="line"><span>    </span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- (void)setupViewLayouts {</span></span>
<span class="line"><span>    </span></span>
<span class="line"><span>    </span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#pragma mark - Events</span></span>
<span class="line"><span> </span></span>
<span class="line"><span>#pragma mark - UITableViewDataSource</span></span>
<span class="line"><span> </span></span>
<span class="line"><span>#pragma mark - UITableViewDelegate</span></span>
<span class="line"><span> </span></span>
<span class="line"><span>#pragma mark - Public Methods</span></span>
<span class="line"><span> </span></span>
<span class="line"><span>#pragma mark - Private Methods</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#pragma mark - Setter </span></span>
<span class="line"><span></span></span>
<span class="line"><span>#pragma mark - Getter</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br><span class="line-number">31</span><br><span class="line-number">32</span><br><span class="line-number">33</span><br><span class="line-number">34</span><br><span class="line-number">35</span><br><span class="line-number">36</span><br><span class="line-number">37</span><br><span class="line-number">38</span><br><span class="line-number">39</span><br><span class="line-number">40</span><br><span class="line-number">41</span><br><span class="line-number">42</span><br><span class="line-number">43</span><br><span class="line-number">44</span><br><span class="line-number">45</span><br><span class="line-number">46</span><br></div></div><p>Xcode的代码模板路径</p><p><code>/Applications/Xcode.app/Contents/Developer/Platforms/iPhoneOS.platform/Developer/Library/Xcode/Templates/File Templates/iOS/Source/Cocoa Touch Class.xctemplate</code></p><p>将Clone下来的项目中的FileTemplate中的文件拖入 该目录即可</p><h4 id="oc-extension" tabindex="-1">OC Extension <a class="header-anchor" href="#oc-extension" aria-label="Permalink to &quot;OC Extension&quot;">​</a></h4><ul><li>Foundation中存放一些Cocoa Foundation中常用的扩展类</li><li>UIKit中存放一些Cocoa中常用的扩展类</li></ul><h4 id="swift-extension" tabindex="-1">Swift Extension <a class="header-anchor" href="#swift-extension" aria-label="Permalink to &quot;Swift Extension&quot;">​</a></h4><p>该目录中存放一些Swift中常用的扩展类</p><h4 id="utils" tabindex="-1">Utils <a class="header-anchor" href="#utils" aria-label="Permalink to &quot;Utils&quot;">​</a></h4><p>该目录中存放一些项目中常用的工具类</p>`,22)])])}const m=n(l,[["render",i]]);export{d as __pageData,m as default};
