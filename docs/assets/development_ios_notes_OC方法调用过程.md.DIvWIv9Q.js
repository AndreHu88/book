import{G as n,c as a,H as p,o as e}from"./chunks/framework.BQjMPO9S.js";const m=JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[{"level":2,"title":"OC方法调用过程","slug":"oc方法调用过程","link":"#oc方法调用过程","children":[{"level":3,"title":"objc函数调用总结","slug":"objc函数调用总结","link":"#objc函数调用总结","children":[]},{"level":3,"title":"runtime的运行机制","slug":"runtime的运行机制","link":"#runtime的运行机制","children":[]}]}],"relativePath":"development/ios/notes/OC方法调用过程.md","filePath":"development/ios/notes/OC方法调用过程.md","lastUpdated":1786379077000}'),l={name:"development/ios/notes/OC方法调用过程.md"};function i(c,s,r,t,b,o){return e(),a("div",null,[...s[0]||(s[0]=[p(`<h2 id="oc方法调用过程" tabindex="-1">OC方法调用过程 <a class="header-anchor" href="#oc方法调用过程" aria-label="Permalink to &quot;OC方法调用过程&quot;">​</a></h2><h3 id="objc函数调用总结" tabindex="-1">objc函数调用总结 <a class="header-anchor" href="#objc函数调用总结" aria-label="Permalink to &quot;objc函数调用总结&quot;">​</a></h3><p>Objective-C是动态语言，编译时并不决定函数的调用，通俗的讲，所有的类型声明都是给编译器看的。OC的函数调用实际上就是向一个objc对象(或者Class)<strong>发消息</strong>，发消息实际上就是沿着它的isa指针寻找真正的函数地址</p><p>runtime中声明了id和Class的类型，简化如下</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>struct objc_class {</span></span>
<span class="line"><span>    struct objc_class *isa;</span></span>
<span class="line"><span>    };</span></span>
<span class="line"><span>    struct objc_object {</span></span>
<span class="line"><span>    struct objc_class *isa;</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span></span></span>
<span class="line"><span>typedef struct objc_class *Class; //类  (class object)</span></span>
<span class="line"><span>typedef struct objc_object *id;   //对象 (instance of class)</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br></div></div><p>在objc中，id代表了一个对象。凡是首地址是*isa的结构体指针，都可以被认为是objc的对象。运行时通过isa指针，可以查找到该对象是属于什么类</p><p>只要一个对象满足下面的结构，就可以对它发消息</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>struct objc_object {</span></span>
<span class="line"><span>    Class isa;</span></span>
<span class="line"><span>} *id</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br></div></div><h3 id="runtime的运行机制" tabindex="-1">runtime的运行机制 <a class="header-anchor" href="#runtime的运行机制" aria-label="Permalink to &quot;runtime的运行机制&quot;">​</a></h3><p>我们可以通过clang来重写一个类查看cpp代码 clang -rewrite-objc ClassName.m</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>//class的实际结构</span></span>
<span class="line"><span>struct _class_t {</span></span>
<span class="line"><span>    struct _class_t *isa;        //isa指针</span></span>
<span class="line"><span>    struct _class_t *superclass; //父类</span></span>
<span class="line"><span>    void *cache;</span></span>
<span class="line"><span>    void *vtable;</span></span>
<span class="line"><span>    struct _class_ro_t *ro;     //Class包含的信息</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span></span></span>
<span class="line"><span>//Class包含的信息</span></span>
<span class="line"><span>struct _class_ro_t {</span></span>
<span class="line"><span>    unsigned int flags;</span></span>
<span class="line"><span>    unsigned int instanceStart;</span></span>
<span class="line"><span>    unsigned int instanceSize;</span></span>
<span class="line"><span>    unsigned int reserved;</span></span>
<span class="line"><span>    const unsigned char *ivarLayout;</span></span>
<span class="line"><span>    const char *name; //类名</span></span>
<span class="line"><span>    const struct _method_list_t *baseMethods; //方法列表</span></span>
<span class="line"><span>    const struct _objc_protocol_list *baseProtocols;  //协议列表</span></span>
<span class="line"><span>    const struct _ivar_list_t *ivars; //ivar列表</span></span>
<span class="line"><span>    const unsigned char *weakIvarLayout;</span></span>
<span class="line"><span>    const struct _prop_list_t *properties; //属性列表</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span></span></span>
<span class="line"><span>//Person(meta-class)</span></span>
<span class="line"><span>struct _class_t OBJC_METACLASS_$_Person  = {</span></span>
<span class="line"><span>    .isa        = &amp;OBJC_METACLASS_$_NSObject,</span></span>
<span class="line"><span>    .superclass = &amp;OBJC_METACLASS_$_NSObject,</span></span>
<span class="line"><span>    .cache      = (void *)&amp;_objc_empty_cache,</span></span>
<span class="line"><span>    .vtable     = (void *)&amp;_objc_empty_vtable,</span></span>
<span class="line"><span>    .ro         = &amp;_OBJC_METACLASS_RO_$_Person, //包含了类方法等</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span></span></span>
<span class="line"><span>//Person(Class)</span></span>
<span class="line"><span>struct _class_t OBJC_CLASS_$_Person = {</span></span>
<span class="line"><span>    .isa        = &amp;OBJC_METACLASS_$_Person,   //此处isa指向meta-class</span></span>
<span class="line"><span>    .superclass = &amp;OBJC_CLASS_$_NSObject,</span></span>
<span class="line"><span>    .superclass = (void *)&amp;_objc_empty_cache,</span></span>
<span class="line"><span>    .vtable     = (void *)&amp;_objc_empty_vtable,</span></span>
<span class="line"><span>    .ro         = &amp;_OBJC_CLASS_RO_$_Person,   //包含了实例方法 ivar信息等</span></span>
<span class="line"><span>};</span></span>
<span class="line"><span></span></span>
<span class="line"><span>typedef struct objc_object Person;   //定义NyanCat类型</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br><span class="line-number">31</span><br><span class="line-number">32</span><br><span class="line-number">33</span><br><span class="line-number">34</span><br><span class="line-number">35</span><br><span class="line-number">36</span><br><span class="line-number">37</span><br><span class="line-number">38</span><br><span class="line-number">39</span><br><span class="line-number">40</span><br><span class="line-number">41</span><br><span class="line-number">42</span><br><span class="line-number">43</span><br></div></div><p>所有实例的isa都指向了Class，Class是一个全局变量，其中记录了类名，成员变量，property信息，实例方法列表，协议列表</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Person *jack = [Person alloc] init];</span></span>
<span class="line"><span>[jack walk];</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br></div></div><p>向jack(instance)发送walk消息时，运行时会通过isa指针查找到Person(class)，Class中保存着本类中定义的实例方法的指针</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>[Person eat];</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br></div></div><p>向Person发送eat消息时，runtime会通过isa查找到Person(meta-class),这里保存本类定义的类方法的指针</p><p><code>obj_msgSend()</code>实际上是找到这个函数指针，然后调用它</p><p><a href="https://developer.apple.com/documentation/objectivec/objective-c_runtime?language=objc" target="_blank" rel="noreferrer">runtime官方文档</a></p>`,18)])])}const d=n(l,[["render",i]]);export{m as __pageData,d as default};
