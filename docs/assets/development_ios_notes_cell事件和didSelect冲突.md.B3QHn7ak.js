import{G as n,c as a,H as e,o as l}from"./chunks/framework.BQjMPO9S.js";const d=JSON.parse('{"title":"cell事件和didSelect方法冲突","description":"","frontmatter":{},"headers":[],"relativePath":"development/ios/notes/cell事件和didSelect冲突.md","filePath":"development/ios/notes/cell事件和didSelect冲突.md","lastUpdated":1786379077000}'),p={name:"development/ios/notes/cell事件和didSelect冲突.md"};function i(c,s,t,r,o,u){return l(),a("div",null,[...s[0]||(s[0]=[e(`<h1 id="cell事件和didselect方法冲突" tabindex="-1">cell事件和didSelect方法冲突 <a class="header-anchor" href="#cell事件和didselect方法冲突" aria-label="Permalink to &quot;cell事件和didSelect方法冲突&quot;">​</a></h1><p>我们有时候在Cell上添加了手势，发现不响应对应的事件， debug的时候发现没有走对应的事件方法，却走了cell的didSelect方法，用以下代码可以处理</p><p>实现<code>UIGestureRecognizerDelegate</code>的代理方法</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>public func gestureRecognizer(_ gestureRecognizer: UIGestureRecognizer, shouldReceive touch: UITouch) -&gt; Bool {</span></span>
<span class="line"><span>        </span></span>
<span class="line"><span>        let touchClass = NSStringFromClass((touch.view?.classForCoder)!)</span></span>
<span class="line"><span>        let supClass = NSStringFromClass((touch.view?.superview?.classForCoder)!)</span></span>
<span class="line"><span>        </span></span>
<span class="line"><span>        if touchClass == &quot;UITableView&quot; || touchClass == &quot;UICollectionView&quot; ||</span></span>
<span class="line"><span>            supClass == &quot;UITableView&quot; || supClass == &quot;UICollectionView&quot; ||</span></span>
<span class="line"><span>            touchClass == &quot;UITableViewCellContentView&quot; || supClass == &quot;UITableViewCell&quot; {</span></span>
<span class="line"><span>            return false</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>        </span></span>
<span class="line"><span>        let touchPoint = touch.location(in: contentView)</span></span>
<span class="line"><span>        if contentView.layer.contains(touchPoint) {</span></span>
<span class="line"><span>            return false</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>        </span></span>
<span class="line"><span>        return true</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    </span></span>
<span class="line"><span>}</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br></div></div><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>- (BOOL)gestureRecognizer:(UIGestureRecognizer *)gestureRecognizer shouldReceiveTouch:(UITouch *)touch{</span></span>
<span class="line"><span>    </span></span>
<span class="line"><span>    NSString *touchClassName = NSStringFromClass([touch.view class]);</span></span>
<span class="line"><span>    </span></span>
<span class="line"><span>    // 若为UITableViewCellContentView（即点击了tableViewCell），</span></span>
<span class="line"><span>    if ([touchClassName isEqualToString:@&quot;UITableViewCellContentView&quot;] ||</span></span>
<span class="line"><span>        [touchClassName  isEqualToString:@&quot;UICollectionView&quot;] ||</span></span>
<span class="line"><span>        [touchClassName  isEqualToString:@&quot;UITableView&quot;]) {</span></span>
<span class="line"><span>        </span></span>
<span class="line"><span>        // cell 不需要响应 父视图的手势，保证didselect 可以正常</span></span>
<span class="line"><span>        return NO;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    //默认都需要响应</span></span>
<span class="line"><span>    return  YES;</span></span>
<span class="line"><span>}</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br></div></div>`,5)])])}const m=n(p,[["render",i]]);export{d as __pageData,m as default};
