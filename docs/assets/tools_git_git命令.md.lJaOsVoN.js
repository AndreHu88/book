import{G as n,c as a,H as p,o as e}from"./chunks/framework.BQjMPO9S.js";const m=JSON.parse('{"title":"git相关总结","description":"","frontmatter":{},"headers":[{"level":2,"title":"git命令","slug":"git命令","link":"#git命令","children":[{"level":4,"title":"基本操作","slug":"基本操作","link":"#基本操作","children":[]},{"level":4,"title":"分支操作","slug":"分支操作","link":"#分支操作","children":[]}]}],"relativePath":"tools/git/git命令.md","filePath":"tools/git/git命令.md","lastUpdated":1786379077000}'),l={name:"tools/git/git命令.md"};function i(r,s,t,c,b,o){return e(),a("div",null,[...s[0]||(s[0]=[p(`<h1 id="git相关总结" tabindex="-1">git相关总结 <a class="header-anchor" href="#git相关总结" aria-label="Permalink to &quot;git相关总结&quot;">​</a></h1><h2 id="git命令" tabindex="-1">git命令 <a class="header-anchor" href="#git命令" aria-label="Permalink to &quot;git命令&quot;">​</a></h2><h4 id="基本操作" tabindex="-1">基本操作 <a class="header-anchor" href="#基本操作" aria-label="Permalink to &quot;基本操作&quot;">​</a></h4><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span># 初始化本地git仓库（创建新仓库）</span></span>
<span class="line"><span>git init                                                  </span></span>
<span class="line"><span></span></span>
<span class="line"><span># 配置用户名</span></span>
<span class="line"><span>git config --global user.name &quot;xxx&quot;    </span></span>
<span class="line"><span></span></span>
<span class="line"><span># 配置邮件                   </span></span>
<span class="line"><span>git config --global user.email &quot;xxx@xxx.com&quot;  </span></span>
<span class="line"><span>                                               </span></span>
<span class="line"><span># 查看当前版本状态（是否修改）</span></span>
<span class="line"><span>git status </span></span>
<span class="line"><span></span></span>
<span class="line"><span># 增加当前子目录下所有更改过的文件至index</span></span>
<span class="line"><span>git add .</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 提交</span></span>
<span class="line"><span>git commit -m &#39;xx&#39; </span></span>
<span class="line"><span></span></span>
<span class="line"><span># 将当前分支push到远程master分支</span></span>
<span class="line"><span>git push origin master</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 获取远程分支master并merge到当前分支</span></span>
<span class="line"><span>git pull origin master</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br></div></div><h4 id="分支操作" tabindex="-1">分支操作 <a class="header-anchor" href="#分支操作" aria-label="Permalink to &quot;分支操作&quot;">​</a></h4><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span># 显示本地分支</span></span>
<span class="line"><span>git branch</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 显示所有分支</span></span>
<span class="line"><span>git branch -a</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br></div></div>`,6)])])}const d=n(l,[["render",i]]);export{m as __pageData,d as default};
