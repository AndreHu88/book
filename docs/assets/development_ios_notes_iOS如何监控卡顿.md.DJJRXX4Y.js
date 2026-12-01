import{G as n,c as a,H as p,o as e}from"./chunks/framework.BQjMPO9S.js";const l="/book/assets/17049761585790.DUwpTgBg.png",r="/book/assets/17049761585824.DI7S-x5A.png",i="/book/assets/17049761585845.DINogm8b.png",o="/book/assets/17049761585857.bSExhM-c.jpg",L=JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[{"level":3,"title":"什么叫卡顿","slug":"什么叫卡顿","link":"#什么叫卡顿","children":[]},{"level":3,"title":"CPU和GPU","slug":"cpu和gpu","link":"#cpu和gpu","children":[]},{"level":3,"title":"屏幕成像原理","slug":"屏幕成像原理","link":"#屏幕成像原理","children":[]},{"level":3,"title":"卡顿原因分析","slug":"卡顿原因分析","link":"#卡顿原因分析","children":[]},{"level":3,"title":"怎么监控应用的卡顿情况","slug":"怎么监控应用的卡顿情况","link":"#怎么监控应用的卡顿情况","children":[]},{"level":3,"title":"Runloop监控卡顿","slug":"runloop监控卡顿","link":"#runloop监控卡顿","children":[]}],"relativePath":"development/ios/notes/iOS如何监控卡顿.md","filePath":"development/ios/notes/iOS如何监控卡顿.md","lastUpdated":1786379077000}'),c={name:"development/ios/notes/iOS如何监控卡顿.md"};function t(b,s,u,_,m,C){return e(),a("div",null,[...s[0]||(s[0]=[p('<h3 id="什么叫卡顿" tabindex="-1">什么叫卡顿 <a class="header-anchor" href="#什么叫卡顿" aria-label="Permalink to &quot;什么叫卡顿&quot;">​</a></h3><p>CPU与GPU两者总共耗时超出视屏刷新帧最小间隔时间T。</p><p>如果1s刷新正常按照60帧计算，每帧时间大概为16.7ms。如果出现T多次超出这个范围，导致我们1s实际显示帧数远小于60，我们可以定义为产生了卡顿</p><h3 id="cpu和gpu" tabindex="-1">CPU和GPU <a class="header-anchor" href="#cpu和gpu" aria-label="Permalink to &quot;CPU和GPU&quot;">​</a></h3><ul><li>在屏幕成像的过程中，CPU和GPU起着至关重要的作用</li><li>CPU（Central Processing Unit，中央处理器） 对象的创建和销毁、对象属性的调整、布局计算、文本的计算和排版、图片的格式转换和解码、图像的绘制（Core Graphics）</li><li>GPU（Graphics Processing Unit，图形处理器） 纹理的渲染</li><li>在iOS中是双缓冲机制，有前帧缓存、后帧缓存</li></ul><p><img src="'+l+'" alt="image.png"></p><h3 id="屏幕成像原理" tabindex="-1">屏幕成像原理 <a class="header-anchor" href="#屏幕成像原理" aria-label="Permalink to &quot;屏幕成像原理&quot;">​</a></h3><p>GPU 通常有一个机制叫做垂直同步（简写 V-Sync），通常以固定频率进行刷新，这个刷新率就是 VSync 信号产生的频率。CRT 的电子枪按照上面方式，从上到下一行行扫描，扫描完成后显示器就呈现一帧画面，随后电子枪回到初始位置继续下一次扫描。为了把显示器的显示过程和系统的视频控制器进行同步，显示器（或者其他硬件）会用硬件时钟产生一系列的定时信号。当电子枪换到新的一行，准备进行扫描时，显示器会发出一个水平同步信号（horizonal synchronization），简称 HSync；</p><p>简单来说，就是产生一个VSync，之后不断的进行水平同步信号HSync将屏幕显示完，再产生下一个VSync，再不断的进行水平同步信号HSync将屏幕显示完，重复这样的操作。</p><p><img src="'+r+'" alt="image.png"></p><p>按照60FPS的刷帧率，每隔16ms就会有一次VSync信号。1秒是1000ms，1000/60 = 16。</p><h3 id="卡顿原因分析" tabindex="-1">卡顿原因分析 <a class="header-anchor" href="#卡顿原因分析" aria-label="Permalink to &quot;卡顿原因分析&quot;">​</a></h3><p><img src="'+i+'" alt="image.png"></p><p><strong>屏幕成像原理:</strong></p><ul><li>CPU计算显示内容，例如视图创建，布局计算、图片解码、文本绘制等；</li><li>接着 CPU 会将计算好的内容提交到 GPU进行合成、渲染。</li><li>随后 GPU 会把渲染结果提交到帧缓冲区去，等待VSync 信号到来时显示到屏幕上。</li></ul><p><strong>如果此时下一个VSync 信号到来时，CPU或GPU都没有完成相应的工作时，则那一帧将会丢失</strong></p><ul><li>如图第3步：VSync信号回来时，GPU还没有完成相应的工作，这一帧将会丢失</li><li>如图第4步：当第3步丢失了，可能会导致第4步操作缺失，这一步也会丢帧</li></ul><p><strong>卡顿造成的原因通常是CPU和GPU导致的掉帧引起的，主要原因如下：</strong></p><ul><li>主线程在进行大量I/O操作：为了方便代码编写，直接在主线程去写入大量数据；</li><li>主线程在进行大量计算：代码编写不合理，主线程进行复杂计算；</li><li>大量UI绘制：界面过于复杂，UI绘制需要大量时间；</li><li>主线程在等锁：主线程需要获得锁A，但是当前某个子线程持有这个锁A，导致主线程不得不等待主线程完成任务。</li></ul><h3 id="怎么监控应用的卡顿情况" tabindex="-1">怎么监控应用的卡顿情况 <a class="header-anchor" href="#怎么监控应用的卡顿情况" aria-label="Permalink to &quot;怎么监控应用的卡顿情况&quot;">​</a></h3><ul><li>FPS 监控：这是最容易想到的一种方案，如果帧率越高意味着界面越流畅，上文也给出了计算 FPS 的实现方式，通过一段连续的 FPS 计算丢帧率来衡量当前页面绘制的质量</li><li>主线程卡顿监控：这是业内常用的一种检测卡顿的方法，通过开辟一个子线程来监控主线程的 RunLoop，当两个状态区域之间的耗时大于阈值时，就记为发生一次卡顿。美团的移动端性能监控方案 Hertz 采用的就是这种方式</li></ul><h3 id="runloop监控卡顿" tabindex="-1">Runloop监控卡顿 <a class="header-anchor" href="#runloop监控卡顿" aria-label="Permalink to &quot;Runloop监控卡顿&quot;">​</a></h3><p>原理: 平时所说的“卡顿”主要是因为在主线程执行了比较耗时的操作，可以添加Observer到主线程RunLoop中，通过监听RunLoop状态切换的耗时，以达到监控卡顿的目的。 <img src="'+o+`" alt="image.png"></p><p>runloop的伪代码</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>/// 1. 通知Observers，即将进入RunLoop</span></span>
<span class="line"><span>    /// 此处有Observer会创建AutoreleasePool: _objc_autoreleasePoolPush();</span></span>
<span class="line"><span>    __CFRUNLOOP_IS_CALLING_OUT_TO_AN_OBSERVER_CALLBACK_FUNCTION__(kCFRunLoopEntry);</span></span>
<span class="line"><span>    do {</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        /// 2. 通知 Observers: 即将触发 Timer 回调。</span></span>
<span class="line"><span>        __CFRUNLOOP_IS_CALLING_OUT_TO_AN_OBSERVER_CALLBACK_FUNCTION__(kCFRunLoopBeforeTimers);</span></span>
<span class="line"><span>        /// 3. 通知 Observers: 即将触发 Source (非基于port的,Source0) 回调。</span></span>
<span class="line"><span>        __CFRUNLOOP_IS_CALLING_OUT_TO_AN_OBSERVER_CALLBACK_FUNCTION__(kCFRunLoopBeforeSources);</span></span>
<span class="line"><span>        __CFRUNLOOP_IS_CALLING_OUT_TO_A_BLOCK__(block);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        /// 4. 触发 Source0 (非基于port的) 回调。</span></span>
<span class="line"><span>        __CFRUNLOOP_IS_CALLING_OUT_TO_A_SOURCE0_PERFORM_FUNCTION__(source0);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        /// 5. GCD处理main block</span></span>
<span class="line"><span>        __CFRUNLOOP_IS_CALLING_OUT_TO_A_BLOCK__(block);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        /// 6. 通知Observers，即将进入休眠</span></span>
<span class="line"><span>        /// 此处有Observer释放并新建AutoreleasePool: _objc_autoreleasePoolPop(); _objc_autoreleasePoolPush();</span></span>
<span class="line"><span>        __CFRUNLOOP_IS_CALLING_OUT_TO_AN_OBSERVER_CALLBACK_FUNCTION__(kCFRunLoopBeforeWaiting);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        /// 7. sleep to wait msg.</span></span>
<span class="line"><span>        mach_msg() -&gt; mach_msg_trap();</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        /// 8. 通知Observers，线程被唤醒</span></span>
<span class="line"><span>        __CFRUNLOOP_IS_CALLING_OUT_TO_AN_OBSERVER_CALLBACK_FUNCTION__(kCFRunLoopAfterWaiting);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        /// 9. 如果是被Timer唤醒的，回调Timer</span></span>
<span class="line"><span>        __CFRUNLOOP_IS_CALLING_OUT_TO_A_TIMER_CALLBACK_FUNCTION__(timer);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        /// 9. 如果是被dispatch唤醒的，执行所有调用 dispatch_async 等方法放入main queue 的 block</span></span>
<span class="line"><span>        __CFRUNLOOP_IS_SERVICING_THE_MAIN_DISPATCH_QUEUE__(dispatched_block);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        /// 9. 如果如果Runloop是被 Source1 (基于port的) 的事件唤醒了，处理这个事件</span></span>
<span class="line"><span>        __CFRUNLOOP_IS_CALLING_OUT_TO_A_SOURCE1_PERFORM_FUNCTION__(source1);</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span>    } while (...);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    /// 10. 通知Observers，即将退出RunLoop</span></span>
<span class="line"><span>    /// 此处有Observer释放AutoreleasePool: _objc_autoreleasePoolPop();</span></span>
<span class="line"><span>    __CFRUNLOOP_IS_CALLING_OUT_TO_AN_OBSERVER_CALLBACK_FUNCTION__(kCFRunLoopExit);</span></span>
<span class="line"><span>}</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br><span class="line-number">31</span><br><span class="line-number">32</span><br><span class="line-number">33</span><br><span class="line-number">34</span><br><span class="line-number">35</span><br><span class="line-number">36</span><br><span class="line-number">37</span><br><span class="line-number">38</span><br><span class="line-number">39</span><br><span class="line-number">40</span><br><span class="line-number">41</span><br><span class="line-number">42</span><br><span class="line-number">43</span><br></div></div><p>发现NSRunLoop调用方法主要就是在<code>kCFRunLoopBeforeSources</code>和<code>kCFRunLoopBeforeWaiting</code>之间,还有<code>kCFRunLoopAfterWaiting</code>之后,也就是如果我们发现这两个时间内耗时太长,那么就可以判定出此时主线程卡顿。</p><p>那么，我们卡顿监控在 Runloop 的起始最开始和结束最末尾位置添加 Observer，从而获得主线程的开始和结束状态。卡顿监控起一个子线程定时检查主线程的状态，当主线程的状态运行超过一定阈值则认为主线程卡顿，从而标记为一个卡顿</p><p>使用Runloop进行卡顿监控之后，需要定义一个阀值来判定卡顿的出现</p><ol><li>主程序 Runloop 超时的阈值是 2 秒，子线程的检查周期是 1 秒。每隔 1 秒，子线程检查主线程的运行状态；如果检查到主线程 Runloop 运行超过 2 秒则认为是卡顿，并获得当前的线程快照, 获取当前的调用栈。</li><li>假定连续5次超时50ms认为卡顿(当然也包含了单次超时250ms)</li></ol><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>// 开始监听</span></span>
<span class="line"><span>- (void)startMonitor {</span></span>
<span class="line"><span>    if (observer) {</span></span>
<span class="line"><span>        return;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    // 创建信号</span></span>
<span class="line"><span>    semaphore = dispatch_semaphore_create(0);</span></span>
<span class="line"><span>    NSLog(@&quot;dispatch_semaphore_create:%@&quot;,[BGPerformanceMonitor getCurTime]);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    // 注册RunLoop状态观察</span></span>
<span class="line"><span>    CFRunLoopObserverContext context = {0,(__bridge void*)self,NULL,NULL};</span></span>
<span class="line"><span>    //创建Run loop observer对象</span></span>
<span class="line"><span>    //第一个参数用于分配observer对象的内存</span></span>
<span class="line"><span>    //第二个参数用以设置observer所要关注的事件，详见回调函数myRunLoopObserver中注释</span></span>
<span class="line"><span>    //第三个参数用于标识该observer是在第一次进入run loop时执行还是每次进入run loop处理时均执行</span></span>
<span class="line"><span>    //第四个参数用于设置该observer的优先级</span></span>
<span class="line"><span>    //第五个参数用于设置该observer的回调函数</span></span>
<span class="line"><span>    //第六个参数用于设置该observer的运行环境</span></span>
<span class="line"><span>    observer = CFRunLoopObserverCreate(kCFAllocatorDefault,</span></span>
<span class="line"><span>                                       kCFRunLoopAllActivities,</span></span>
<span class="line"><span>                                       YES,</span></span>
<span class="line"><span>                                       0,</span></span>
<span class="line"><span>                                       &amp;runLoopObserverCallBack,</span></span>
<span class="line"><span>                                       &amp;context);</span></span>
<span class="line"><span>    CFRunLoopAddObserver(CFRunLoopGetMain(), observer, kCFRunLoopCommonModes);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    // 在子线程监控时长</span></span>
<span class="line"><span>    dispatch_async(dispatch_get_global_queue(0, 0), ^{</span></span>
<span class="line"><span>        while (YES) {   // 有信号的话 就查询当前runloop的状态</span></span>
<span class="line"><span>            // 假定连续5次超时50ms认为卡顿(当然也包含了单次超时250ms)</span></span>
<span class="line"><span>            // 因为下面 runloop 状态改变回调方法runLoopObserverCallBack中会将信号量递增 1,所以每次 runloop 状态改变后,下面的语句都会执行一次</span></span>
<span class="line"><span>            // dispatch_semaphore_wait:Returns zero on success, or non-zero if the timeout occurred.</span></span>
<span class="line"><span>            long st = dispatch_semaphore_wait(semaphore, dispatch_time(DISPATCH_TIME_NOW, 50*NSEC_PER_MSEC));</span></span>
<span class="line"><span>            NSLog(@&quot;dispatch_semaphore_wait:st=%ld,time:%@&quot;,st,[self getCurTime]);</span></span>
<span class="line"><span>            if (st != 0) {  // 信号量超时了 - 即 runloop 的状态长时间没有发生变更,长期处于某一个状态下</span></span>
<span class="line"><span>                if (!observer) {</span></span>
<span class="line"><span>                    timeoutCount = 0;</span></span>
<span class="line"><span>                    semaphore = 0;</span></span>
<span class="line"><span>                    activity = 0;</span></span>
<span class="line"><span>                    return;</span></span>
<span class="line"><span>                }</span></span>
<span class="line"><span>                NSLog(@&quot;st = %ld,activity = %lu,timeoutCount = %d,time:%@&quot;,st,activity,timeoutCount,[self getCurTime]);</span></span>
<span class="line"><span>                // kCFRunLoopBeforeSources - 即将处理source kCFRunLoopAfterWaiting - 刚从休眠中唤醒</span></span>
<span class="line"><span>                // 获取kCFRunLoopBeforeSources到kCFRunLoopBeforeWaiting再到kCFRunLoopAfterWaiting的状态就可以知道是否有卡顿的情况。</span></span>
<span class="line"><span>                // kCFRunLoopBeforeSources:停留在这个状态,表示在做很多事情</span></span>
<span class="line"><span>                if (activity == kCFRunLoopBeforeSources || activity == kCFRunLoopAfterWaiting) {    // 发生卡顿,记录卡顿次数</span></span>
<span class="line"><span>                    if (++timeoutCount &lt; 5) {</span></span>
<span class="line"><span>                        continue;   // 不足 5 次,直接 continue 当次循环,不将timeoutCount置为0</span></span>
<span class="line"><span>                    }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                    // 收集Crash信息也可用于实时获取各线程的调用堆栈</span></span>
<span class="line"><span>                    PLCrashReporterConfig *config = [[PLCrashReporterConfig alloc] initWithSignalHandlerType:PLCrashReporterSignalHandlerTypeBSD symbolicationStrategy:PLCrashReporterSymbolicationStrategyAll];</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                    PLCrashReporter *crashReporter = [[PLCrashReporter alloc] initWithConfiguration:config];</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                    NSData *data = [crashReporter generateLiveReport];</span></span>
<span class="line"><span>                    PLCrashReport *reporter = [[PLCrashReport alloc] initWithData:data error:NULL];</span></span>
<span class="line"><span>                    NSString *report = [PLCrashReportTextFormatter stringValueForCrashReport:reporter withTextFormat:PLCrashReportTextFormatiOS];</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                    NSLog(@&quot;---------卡顿信息\\n%@\\n--------------&quot;,report);</span></span>
<span class="line"><span>                }</span></span>
<span class="line"><span>            }</span></span>
<span class="line"><span>            NSLog(@&quot;dispatch_semaphore_wait timeoutCount = 0，time:%@&quot;,[self getCurTime]);</span></span>
<span class="line"><span>            timeoutCount = 0;</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>    });</span></span>
<span class="line"><span>}</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br><span class="line-number">31</span><br><span class="line-number">32</span><br><span class="line-number">33</span><br><span class="line-number">34</span><br><span class="line-number">35</span><br><span class="line-number">36</span><br><span class="line-number">37</span><br><span class="line-number">38</span><br><span class="line-number">39</span><br><span class="line-number">40</span><br><span class="line-number">41</span><br><span class="line-number">42</span><br><span class="line-number">43</span><br><span class="line-number">44</span><br><span class="line-number">45</span><br><span class="line-number">46</span><br><span class="line-number">47</span><br><span class="line-number">48</span><br><span class="line-number">49</span><br><span class="line-number">50</span><br><span class="line-number">51</span><br><span class="line-number">52</span><br><span class="line-number">53</span><br><span class="line-number">54</span><br><span class="line-number">55</span><br><span class="line-number">56</span><br><span class="line-number">57</span><br><span class="line-number">58</span><br><span class="line-number">59</span><br><span class="line-number">60</span><br><span class="line-number">61</span><br><span class="line-number">62</span><br><span class="line-number">63</span><br><span class="line-number">64</span><br><span class="line-number">65</span><br><span class="line-number">66</span><br><span class="line-number">67</span><br><span class="line-number">68</span><br></div></div>`,30)])])}const d=n(c,[["render",t]]);export{L as __pageData,d as default};
