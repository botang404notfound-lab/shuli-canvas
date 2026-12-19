(()=>{"use strict";const GW=window.GW=window.GW||{},t=String.raw,a=[];function chapter(t,e,r,m,i){const c=i.trim().split("\n").map(a=>{const[e,r,m,i,c,n,s]=a.trim().split("|"),o={id:t+"."+e,title:r,phrase:m||r};return i&&(o.latex=i),c&&(o.conditions=c.split("；")),n&&(o.expanded=n),s&&(o.keywords=s.split("、")),o});a.push({id:t,title:e,module:r,topic:m,entries:c})}chapter("kinematics","运动学","力学","运动学与曲线",t`
    stopping-distance|匀减速停车距离|令末速度为零，可得停车距离：|s=\frac{v_0^2}{2\lvert a\rvert}|加速度恒定且与初速度方向相反；只用于停车前
    interval-mean|时段中点速度|匀变速过程中，该时段的平均速度等于其中间时刻的瞬时速度。|\frac{x(t_2)-x(t_1)}{t_2-t_1}=v\!\left(\frac{t_1+t_2}{2}\right)|加速度恒定，t₂ 大于 t₁
    gap|追及中的间距变化率|在前车仍在前方的区间，间距的变化率由两车速度差给出：|\frac{\mathrm d d}{\mathrm dt}=v_{\mathrm{前}}-v_{\mathrm{后}}|两车在同一直线上行驶，取由后车指向前车为正方向
    turning-point|方向反转判据|先求速度为零的时刻，再检查该时刻前后速度是否异号。||速度连续，且仅考察直线运动
    average-velocity|平均速度|由平均速度的定义式可得：|\bar v=\frac{\Delta x}{\Delta t}|一维运动中位移带正负号；分子是位移，不能以路程替代
    average-acceleration|平均加速度|由平均加速度的定义式可得：|\bar a=\frac{\Delta v}{\Delta t}|速度增量取末速度减初速度；匀变速时等于瞬时加速度
    velocity-time|速度与时间|由匀变速直线运动的速度公式可得：|v=v_0+at|加速度恒定，各量沿同一坐标轴取正负号
    displacement-time|位移与时间|由匀变速直线运动的位移公式可得：|x=v_0t+\frac12 at^2|以初位置为坐标原点，加速度恒定
    velocity-displacement|速度与位移|由速度与位移的关系式可得：|v^2-v_0^2=2ax|匀变速直线运动，x 为带正负号的位移
    mean-endpoint|中间时刻速度与位移|由平均速度公式可得：|x=\frac{v_0+v}{2}t|匀变速直线运动
    successive-interval|逐差法|由逐差法的基本关系可得：|x_{i+1}-x_i=aT^2|xᵢ 是第 i 个等时段内的位移；各时段时长均为 T，且加速度恒定||纸带、逐差
    free-fall|自由落体|由自由落体运动规律可得：|h=\frac12 gt^2|由静止释放，忽略空气阻力，取竖直向下为正方向
    vertical-throw|竖直上抛|由竖直上抛运动规律可得：|v=v_0-gt|忽略空气阻力，取竖直向上为正方向|y=v_0t-\frac12gt^2
    meeting|相遇条件|根据相遇条件可得：|x_1(t)=x_2(t)|使用同一参考系、原点和计时起点
    relative-velocity|相对速度|根据相对速度关系可得：|\vec v_{12}=\vec v_1-\vec v_2|两速度在同一参考系下测得，v₁₂ 为物体 1 相对物体 2 的速度
    vt-slope|速度图像斜率|由 v–t 图像的斜率可知加速度。
    vt-area|速度图像有向面积|由 v–t 图像与时间轴所围的有向面积可知位移。
    xt-slope|位置图像切线斜率|由 x–t 图像的切线斜率可知瞬时速度。
    speed|平均速率|由平均速率的定义式可得：|\bar v_{\mathrm{速率}}=\frac{s}{\Delta t}|s 为总路程
  `),chapter("forces","相互作用与受力分析","力学","受力与静力学",t`
    incline-normal|斜面支持力|垂直于斜面方向列平衡方程，得支持力为：|N=mg\cos\theta|固定斜面，物体无垂直斜面的加速度，该方向只有支持力和重力分量
    spring-series|串联轻弹簧等效劲度|由轻弹簧串联伸长量相加可得：|\frac1{k_{\mathrm{等效}}}=\frac1{k_1}+\frac1{k_2}|两弹簧处于线性范围，连接处无额外轴向外力
    spring-parallel|并联轻弹簧等效劲度|由并联弹簧的形变量相同、弹力相加可得：|k_{\mathrm{等效}}=k_1+k_2|两弹簧并列同向、两端共同移动，且处于线性范围
    friction-direction|摩擦力方向判断|先判断接触面间的相对滑动方向或相对滑动趋势，再确定摩擦力方向。||适用于两接触面间的滑动摩擦力或静摩擦力分析
    diagram|受力分析|对物体进行受力分析，如图所示。
    body|单体研究对象|以物体为研究对象。
    system|系统研究对象|以两物体组成的系统为研究对象。
    incline-axes|斜面坐标系|沿斜面方向和垂直斜面方向建立直角坐标系。
    components|正交分解|将各力沿坐标轴方向进行正交分解。
    equilibrium|共点力平衡|由共点力平衡条件可得：|\sum_i\vec F_i=\vec 0|惯性参考系中质点静止或做匀速直线运动
    hooke|胡克定律|由胡克定律可得：|F=kx|在弹性限度内，x 为相对于原长的形变量大小
    sliding-friction|滑动摩擦力|由滑动摩擦力公式可得：|f_{\mathrm{k}}=\mu_{\mathrm{k}}N|接触面有相对滑动，方向与相对滑动方向相反
    static-range|静摩擦力范围|由静摩擦力的取值范围可知：|0\le f_{\mathrm{s}}\le f_{\mathrm{s,max}}|实际大小由受力及运动状态决定
    static-maximum|最大静摩擦力|由最大静摩擦力关系可得：|f_{\mathrm{s,max}}=\mu_{\mathrm{s}}N|静摩擦临界，μₛ 为静摩擦因数
    impending-slide|将要相对滑动|当两物体将要发生相对滑动时，静摩擦力达到最大值。||接触面尚未进入滑动摩擦状态
    separate|恰好分离|当两物体恰好分离时，接触面的弹力为零。||接触面只能提供推力且处于分离临界
    slack|轻绳松弛|当轻绳恰好松弛时，绳的拉力为零。||轻绳只能提供拉力
  `),chapter("newton","牛顿运动定律","力学","牛顿定律与连接体",t`
    elevator|电梯中的视重|以竖直向上为正，人的视重对应地板支持力的大小：|N=m(g+a_y)|人与地板保持接触，竖直方向仅受重力和地板支持力
    atwood|阿特伍德机加速度|对两物体分别列动力学方程并消去绳张力，得到：|a=\frac{m_2-m_1}{m_1+m_2}g|轻绳不可伸长且绷紧，定滑轮质量及摩擦可忽略，以 m₂ 向下为正
    rough-incline|粗糙斜面下滑加速度|沿斜面向下列牛顿第二定律可得：|a=g(\sin\theta-\mu_{\mathrm k}\cos\theta)|物体沿固定斜面向下滑动，仅受重力、支持力和滑动摩擦力
    conveyor|传送带速度匹配|速度相等后，重新判断物体相对传送带是否滑动。||能否同步须检验所需静摩擦力是否超过最大静摩擦力
    first|牛顿第一定律|当物体所受合力为零时，物体保持静止或匀速直线运动状态。||在惯性参考系中
    second|牛顿第二定律|由牛顿第二定律可得：|\sum_i\vec F_i=m\vec a|惯性参考系中，研究对象质量恒定|\begin{cases}\sum F_x=ma_x\\ \sum F_y=ma_y\end{cases}|牛二、动力学、NEDL
    horizontal|水平方向动力学|沿水平方向，由牛顿第二定律可得：|\sum F_x=ma_x|沿所选坐标轴取正负号
    vertical|竖直方向动力学|沿竖直方向，由牛顿第二定律可得：|\sum F_y=ma_y|沿所选坐标轴取正负号
    third|牛顿第三定律|由牛顿第三定律可得：|\vec F_{12}=-\vec F_{21}|两力分别作用在相互作用的两个物体上||作用力、反作用力
    weightless|完全失重|在完全失重状态下，物体对相应支持面的压力或对悬挂物的拉力为零。||典型情形为仅受重力而自由运动；重力仍存在
    connected|连接体约束|根据绳长不变的约束，建立两物体沿绳方向的位移、速度和加速度关系。||轻绳绷紧且不可伸长；遇动滑轮须按实际绳段列约束式
  `),chapter("projectile","曲线运动与抛体运动","力学","运动学与曲线",t`
    direction|平抛速度偏角|由平抛速度的水平和竖直分量可得：|\tan\alpha=\frac{gt}{v_0}|α 为速度相对初速度方向向下偏转的角，忽略空气阻力且 v₀ 大于零
    landing|斜抛回到同高度的射程|由竖直位移为零及水平匀速关系可得：|R=\frac{v_0^2\sin(2\theta)}g|抛出与落点等高，忽略空气阻力，发射角在 0° 和 90° 之间
    apex|斜抛相对抛出点的最大高度|最高点竖直速度为零，由竖直运动关系可得：|H=\frac{v_0^2\sin^2\theta}{2g}|初速度有向上分量，重力加速度恒定，忽略空气阻力
    composition|运动的合成与分解|根据运动的合成与分解规律可得：
    axes|抛体运动分解|将运动沿水平方向和竖直方向分解。
    horizontal|平抛水平位移|物体在水平方向做匀速直线运动：|x=v_0t|以抛出点为原点，初速度水平，忽略空气阻力
    vertical|平抛竖直位移|物体在竖直方向做自由落体运动：|y=\frac12gt^2|竖直向下为正，初始竖直速度为零
    speed|平抛速度大小|由平抛运动的速度关系可得：|v=\sqrt{v_0^2+g^2t^2}|重力加速度恒定，忽略空气阻力
    trajectory|平抛轨迹|由平抛运动的轨迹方程可得：|y=\frac{gx^2}{2v_0^2}|竖直向下为正，且 v₀ 非零
    oblique|斜抛运动方程|将斜抛运动沿水平方向和竖直方向分解：|\begin{cases}x=v_0t\cos\theta\\y=v_0t\sin\theta-\frac12gt^2\end{cases}|以抛出点为原点，竖直向上为正，忽略空气阻力
  `),chapter("circular","圆周运动","力学","圆周与天体",t`
    banked-road|倾斜弯道设计速度|不计侧向摩擦时，由支持力分解可得：|v=\sqrt{rg\tan\theta}|车辆沿水平圆弧运动，路面内低外高，θ 为路面倾角
    rotating-platform|转台上物体的临界转速|达到不打滑的临界状态时，最大静摩擦力提供向心力：|\omega_{\max}=\sqrt{\frac{\mu_{\mathrm s}g}{r}}|水平匀速转台，物体仅靠底面静摩擦获得向心力，r 大于零
    conical-pendulum|圆锥摆受力方程|分别沿竖直方向与水平径向列方程：|\begin{cases}F_T\cos\theta=mg\\F_T\sin\theta=mv^2/r\end{cases}|轻绳绷紧，摆球做水平匀速圆周运动，θ 为绳与竖直方向夹角
    speed|线速度与角速度|由线速度与角速度的关系可得：|v=\omega r|ω 为角速度大小，按弧度每秒计
    angular|角速度与周期|由角速度与周期的关系可得：|\omega=\frac{2\pi}{T}|匀速圆周运动
    centripetal|向心加速度|由向心加速度公式可得：|a_{\mathrm n}=\frac{v^2}{r}=\omega^2r|方向指向圆心
    radial-force|径向合力|沿半径指向圆心方向，由牛顿第二定律可得：|\sum F_r=\frac{mv^2}{r}|径向向内为正；向心力是径向合力
    top|最高点临界|当物体恰好通过最高点时，根据具体约束条件列出临界方程。||先判断约束只能拉、只能推，还是可双向施力
    string-top|轻绳最高点临界|最高点轻绳拉力恰为零时，重力独自提供向心力：|mg=\frac{mv^2}{r}|竖直圆周轻绳模型；最高点无其他径向力|v_{\min}=\sqrt{gr}|内轨道、最高点
    inner-track-top|内轨最高点临界|单侧内轨道的最高点，支持力恰为零时有：|mg=\frac{mv^2}{r}|物体在轨道内侧运动，无其他径向力
    outer-track|外轨脱离|当外轨道的支持力恰为零时，物体处于脱离临界。||根据当前位置重力的径向分量列式
    rod-top|轻杆最高点|在轻杆模型的最高点，将杆力按可能的拉力或压力列入径向方程。||轻杆能推也能拉
  `),chapter("gravity","万有引力与航天","力学","圆周与天体",t`
    altitude|高度处的重力加速度|由天体外部引力关系可得高度 h 处的重力加速度：|g_h=g_0\left(\frac{R}{R+h}\right)^2|球对称天体且忽略自转，g₀ 为表面重力加速度
    escape|第二宇宙速度|以无穷远处为零势能，令逃逸临界机械能为零：|v_{\mathrm e}=\sqrt{\frac{2GM}{R}}|从天体表面出发，仅受该天体引力；忽略大气、自转与其他天体影响
    geostationary|地球静止轨道条件|地球静止卫星须在赤道平面内顺着地球自转方向做圆周运动，轨道周期等于地球的恒星自转周期。||地球近似球对称，忽略轨道摄动
    gravity-law|万有引力定律|由万有引力定律可得：|F=G\frac{Mm}{r^2}|两质点或外部两球对称物体，r 为质点间距或球心距
    surface-g|天体表面重力加速度|忽略天体自转影响，由重力与万有引力的关系可得：|g=\frac{GM}{R^2}|R 为球对称天体半径
    orbital-force|卫星径向方程|万有引力提供圆周运动的向心力，有：|G\frac{Mm}{r^2}=\frac{mv^2}{r}|引力为唯一径向力，r=R+h
    orbital-speed|圆轨道速度|由圆轨道卫星的运行速度公式可得：|v=\sqrt{\frac{GM}{r}}|卫星质量远小于中心天体质量，r 为轨道半径
    orbital-period|圆轨道周期|由圆轨道卫星的运行周期公式可得：|T=2\pi\sqrt{\frac{r^3}{GM}}|卫星质量远小于中心天体质量，r 为轨道半径
    kepler|开普勒第三定律|由开普勒第三定律可得：|\frac{a^3}{T^2}=k|a 为轨道半长轴；卫星质量可忽略且绕同一中心天体时 k 相同
    density|天体平均密度|由天体的平均密度定义式可得：|\rho=\frac{M}{V}|
    volume|球体体积|由球体体积公式可得：|V=\frac43\pi R^3|
    first-cosmic|第一宇宙速度|由第一宇宙速度的关系式可得：|v_1=\sqrt{\frac{GM}{R}}|忽略大气和自转，以贴近球形天体表面的理想圆轨道为模型
  `),chapter("energy","功和能","力学","功、能与动量碰撞",t`
    force-graph|变力做功图像法|力的轴向分量与位置图像所围的有向面积给出该力做的功。|W=\int_{x_1}^{x_2}F_x(x)\,\mathrm dx|沿直线运动且力的该分量是位置的单值函数；积分上下限取起末位置
    gravity-height|重力功与高度差|由重力做功仅与始末高度有关可得：|W_G=mg(h_1-h_2)|近地面匀强重力场，h 竖直向上计
    constant-power|恒功率驱动|在速度方向与驱动力同向时，恒功率驱动的牵引力满足：|F=\frac Pv|P 为牵引功率，v 大于零
    efficiency|机械效率|由有用功与总功之比求机械效率：|\eta=\frac{W_{\mathrm{有用}}}{W_{\mathrm{输入}}}|在同一过程内核算，输入功为正，并明确有用输出
    work|恒力做功|由恒力做功的公式可得：|W=Fs\cos\theta|θ 为恒力与位移的夹角
    mean-power|平均功率|由平均功率的定义式可得：|\bar P=\frac{W}{t}|
    instant-power|瞬时功率|由瞬时功率公式可得：|P=Fv\cos\theta|v 是力的作用点的瞬时速度，θ 为力与速度夹角
    kinetic|动能表达式|由动能的表达式可得：|E_{\mathrm k}=\frac12mv^2|经典力学质点模型
    gravity-potential|重力势能|由重力势能的表达式可得：|E_{\mathrm p}=mgh|近地面重力场近似均匀，h 相对于选定的零势能平面
    spring-potential|弹性势能|由弹性势能的表达式可得：|E_{\mathrm p}=\frac12kx^2|在线性弹性范围内，以弹簧原长为零势能状态
    kinetic-theorem|动能定理|由动能定理可得：|W_{\mathrm{合}}=\Delta E_{\mathrm k}|经典质点模型；合功为各力对所选物体做功的代数和|W_{\mathrm{合}}=\frac12mv_2^2-\frac12mv_1^2|动能、做功、速度、功能关系、DNDL
    gravity-work|重力做功与势能|由重力做功与重力势能变化的关系可得：|W_G=-\Delta E_{\mathrm p}|Eₚ 指重力势能
    mechanical-conservation|机械能守恒|由机械能守恒定律可得：|E_{\mathrm{k},1}+E_{\mathrm{p},1}=E_{\mathrm{k},2}+E_{\mathrm{p},2}|选定系统；计入重力和弹力对应势能，其他力对系统做的总功为零
    mechanical-change|其他力做功与机械能变化|根据机械能变化与其他力做功的关系可得：|W_{\mathrm{其他}}=\Delta E_{\mathrm{机械}}|W其他 指除所计入势能所对应的保守力之外，各力做的总功
    total-conservation|能量守恒|由能量守恒定律可得：|E_{\mathrm{总},1}=E_{\mathrm{总},2}|系统与外界无净能量交换；存在能量交换时须计入输入和输出
    friction-heat|摩擦生热|由滑动摩擦生热关系可得：|Q=f\Delta s_{\mathrm{相对}}|滑动摩擦力大小恒定；Δs相对 为两个接触面间的相对滑动路程
    work-energy|功能关系|根据功能关系可得：||先明确系统、能量变化和外界做功
    whole-process|全过程动能定理|从初状态到末状态，对该过程应用动能定理。
  `),chapter("momentum","动量与碰撞","力学","功、能与动量碰撞",t`
    inelastic-speed|完全非弹性碰撞的共同速度|由动量守恒及碰后共同运动可得：|v'=\frac{m_1v_1+m_2v_2}{m_1+m_2}|一维完全非弹性碰撞，外力冲量可忽略；速度按同一正方向取代数值
    equal-mass-elastic|等质量一维弹性碰撞|等质量两物体在一维弹性碰撞后互换速度。|\begin{cases}v_1'=v_2\\v_2'=v_1\end{cases}|两个物体质量相同，真实发生正碰，所选方向的合外力冲量可忽略
    recoil|静止系统反冲|若系统初始静止，由动量守恒可得：|m_1\vec v_1=-m_2\vec v_2|末态为两部分，合外力冲量为零或可忽略
    force-time-area|冲量图像法|由力—时间图像的有向面积可求冲量分量：|I_x=\int_{t_1}^{t_2}F_x(t)\,\mathrm dt|所用曲线须为该力沿同一固定坐标轴的分量
    momentum|动量|由动量的定义式可得：|\vec p=m\vec v|经典力学中，动量方向与速度方向一致
    impulse|恒力冲量|由恒力冲量公式可得：|\vec I=\vec F\Delta t|在所选时间内力的大小和方向恒定
    theorem|动量定理|由动量定理可得：|\vec I_{\mathrm{合}}=\Delta\vec p|惯性参考系；计算所选物体所受合力的冲量|\vec I_{\mathrm{合}}=m\vec v_2-m\vec v_1|DLDL
    conservation|动量守恒|由动量守恒定律可得：|\sum_i\vec p_{i,\mathrm{初}}=\sum_i\vec p_{i,\mathrm{末}}|所选系统合外力冲量为零或相对可忽略；一维速度按同一正方向取符号|m_1v_1+m_2v_2=m_1v_1'+m_2v_2'|DLSH
    positive|选取正方向|取初速度方向为正方向。
    horizontal|水平方向动量守恒|沿水平方向系统动量守恒，有：|\sum_i p_{i,x,\mathrm{初}}=\sum_i p_{i,x,\mathrm{末}}|水平方向合外力冲量为零或可忽略
    collision|碰撞过程动量守恒|对碰撞过程应用动量守恒定律。||校验所选方向的合外力冲量为零或可忽略
    elastic|弹性碰撞|若碰撞为弹性碰撞，则系统总动能守恒：|\sum_i E_{\mathrm{k},i,\mathrm{初}}=\sum_i E_{\mathrm{k},i,\mathrm{末}}|
    inelastic|完全非弹性碰撞|由完全非弹性碰撞的共同速度条件可得：|v_1'=v_2'|同一方向坐标系中，碰后两物体合在一起运动
    kinetic-loss|碰撞动能损失|由碰撞过程中系统动能的变化可得：|\Delta E_{\mathrm{损}}=E_{\mathrm{k,初}}-E_{\mathrm{k,末}}|对普通非弹性碰撞，结果为非负；释放内能的碰撞须单独分析
    explosion|爆炸过程动量守恒|由爆炸过程中动量守恒的条件可得：||爆炸期间合外力冲量为零或可忽略；总动能可能增大
    feasibility|碰撞可行性检验|根据碰撞的可行性条件进行检验。||检查碰前接近、碰后分离或共同运动，以及能量收支
  `),chapter("oscillation","机械振动","振动与波","简谐运动与振子",t`
    maximum-speed|简谐运动最大速度|振子通过平衡位置时，速率取得最大值：|v_{\max}=\omega A|简谐运动，振幅 A 与角频率 ω 恒定
    phase-space|简谐振子速度与位移|根据简谐运动的位移和速度表达式消去相位，可得：|v^2=\omega^2(A^2-x^2)|x 相对平衡位置；速度的正负需另由运动方向判断
    energy|理想弹簧振子总机械能|由机械能守恒可得：|E=\frac12kA^2|理想无阻尼弹簧振子，以平衡位置为有效势能零点
    displacement|简谐运动位移|由简谐运动的位移表达式可得：|x=A\sin(\omega t+\varphi)|位移相对平衡位置测量，φ 为初相位
    restoring-force|简谐运动回复力|由简谐运动的回复力关系可得：|F=-kx|x 相对平衡位置，负号表示回复力指向平衡位置
    acceleration|简谐运动加速度|由简谐运动的加速度关系可得：|a=-\omega^2x|x 相对平衡位置
    period-frequency|周期与频率|由周期与频率的关系可得：|T=\frac{1}{f}|
    pendulum|单摆周期|由单摆的小角度振动周期公式可得：|T=2\pi\sqrt{\frac{\ell}{g}}|理想单摆，小角度近似，ℓ 为悬点至摆球质心的距离
    spring|弹簧振子周期|由弹簧振子的周期公式可得：|T=2\pi\sqrt{\frac{m}{k}}|理想轻弹簧，线性弹性范围，阻尼和弹簧质量可忽略
    resonance|共振|根据共振条件可知：||外驱动频率接近系统固有频率且阻尼较弱时，受迫振动振幅较大
  `),chapter("waves","机械波","振动与波","机械波与波形",t`
    travel-time|波形传播时间|由传播距离和波速可得：|\Delta t=\frac{s}{v}|沿传播方向量取 s，波速在考察区间恒定
    phase-difference|同一列波的相位差|沿传播方向的两点相位相差：|\lvert\Delta\varphi\rvert=\frac{2\pi\Delta x}{\lambda}|同一时刻的单频简谐行波；相位可按 2π 等价归约
    waveform|波形与质点速度方向|先沿传播方向平移波形一小段，再判断原位置的位移如何改变。||适用于形状随传播保持不变的行波
    speed|波速、波长与频率|由波速、波长和频率的关系可得：|v=\lambda f|
    direction|波传播与质点振动|根据波的传播方向与质点振动方向的关系可知：||横波二者垂直；纵波二者平行
    superposition|相干波叠加|由两列同频相干波的叠加原理可知：||相干波相位差稳定；同方向振动时位移代数相加
    maximum|干涉加强条件|两波同相起振，振动加强处满足：|\Delta r=k\lambda,\quad k=0,1,2,\ldots|两源同频且在同一介质传播，Δr 为到两波源距离差的绝对值
    minimum|干涉减弱条件|两波同相起振，振动减弱处满足：|\Delta r=\left(k+\frac12\right)\lambda,\quad k=0,1,2,\ldots|两源同频且在同一介质传播，两波到达该点的振幅相等时可完全相消
    doppler|多普勒效应|根据多普勒效应可知：||波源与接收者相对接近时接收频率通常升高，相对远离时通常降低
    diffraction|机械波衍射|当障碍物或孔的尺寸与波长相近或更小时，衍射现象明显。
  `),chapter("electrostatics","静电场","静电场与电容","点电荷与电场线",t`
    electrostatic-energy|电荷的电势能|在选定零势能后，电荷在该点的电势能为：|E_{\mathrm p}=q\varphi|q 和 φ 均取带符号值，零势能与零电势的选取对应
    capacitor-energy|电容器储能|由充电过程中的电功可得电容器储能：|E=\frac12CU^2|电容量恒定的理想线性电容器，U 为两极板的电压大小
    field-acceleration|匀强电场中的加速度|由牛顿第二定律可得：|\vec a=\frac qm\vec E|粒子仅受静电力，q 带正负号，适用非相对论近似
    conservation|电荷守恒|由电荷守恒定律可得：|\sum_i q_{i,\mathrm{初}}=\sum_i q_{i,\mathrm{末}}|所选系统无净电荷流入或流出
    coulomb|库仑定律|由库仑定律可得：|F=k\frac{\lvert q_1q_2\rvert}{r^2}|真空中静止点电荷
    field-definition|电场强度|由电场强度的定义式可得：|\vec E=\frac{\vec F}{q}|q 是带正负号的试探电荷；只取它所受的静电力
    point-field|点电荷场强|由真空中点电荷的场强公式可得：|E=k\frac{\lvert Q\rvert}{r^2}|E 为大小，方向沿径向
    field-addition|场强叠加|根据电场强度的叠加原理可得：|\vec E=\sum_i\vec E_i|
    potential|电势|由电势的定义式可得：|\varphi=\frac{E_{\mathrm p}}{q}|先选定零电势；q 带正负号
    voltage|电势差|由电势差的定义式可得：|U_{AB}=\varphi_A-\varphi_B|
    field-work|静电力做功|由静电力做功的关系可得：|W_{AB}=qU_{AB}|q 取代数值，始末位置分别为 A、B
    uniform-field|匀强电场的电势差|由匀强电场中电势差与场强的关系可得：|U_{AB}=Ed|d 为从 A 到 B 沿场强方向的带符号投影
    capacitance|电容定义|由电容的定义式可得：|C=\frac{Q}{U}|Q 取任一极板电荷量大小，U 取两板电压大小
    parallel-plate|平行板电容|由平行板电容器的决定式可得：|C=\frac{\varepsilon S}{d}|均匀介质充满极板间，忽略边缘效应
    accelerate|带电粒子电场加速|对带电粒子的加速过程，由动能定理可得：|qU_{AB}=\Delta E_{\mathrm k}|只有静电力做功，q 与 U 均为带符号量
    deflect|带电粒子电场偏转|对带电粒子的偏转过程，根据运动的合成与分解规律可得：||垂直于匀强电场入射且只受静电力时，类比平抛，沿场强方向按带符号的 qE/m 加速
    attached|连接电源的电容器|电容器与理想恒压电源保持连接，电压不变。
    isolated|断开电源的电容器|电容器与电源断开且无漏电，所带电荷量不变。
  `),chapter("circuits","恒定电流与电路","恒定电流与电路","电路结构与动态分析",t`
    matched-load|电源最大输出功率|将外电阻代入输出功率表达式可得，当外电阻等于内阻时取得最大值：|P_{\max}=\frac{\mathcal E^2}{4r},\quad R=r|电动势和正内阻恒定，外电路为可调纯电阻
    short-current|电源短路电流|令外电阻趋近于零，闭合电路模型给出：|I_{\mathrm{短}}=\frac{\mathcal E}{r}|恒定参数模型，r 大于零；用公式分析短路，不直接对实际电源做短接实验
    voltage-divider|串联电阻分压|由串联电流相同可得：|U_1=U\frac{R_1}{R_1+R_2}|两个欧姆电阻直接串联，分压点不接负载或负载影响可忽略
    current-divider|并联电阻分流|由并联支路电压相同可得：|I_1=I\frac{R_2}{R_1+R_2}|仅有两个欧姆电阻并联且阻值为正，I 是分流前的总电流
    current|电流定义|由电流的定义式可得：|I=\frac{Q}{t}|恒定电流或时间 t 内的平均电流
    microscopic|电流微观表达式|由电流的微观表达式可得：|I=nqSv|q、v 分别取单个载流子的电荷量大小与定向移动速率
    resistance|电阻定义|由电阻的定义式可得：|R=\frac{U}{I}|对非线性元件仅表示该工作点的静态电阻
    resistivity|电阻定律|由电阻定律可得：|R=\rho\frac{\ell}{S}|材料均匀且横截面均匀，ρ 与温度有关
    ohm|部分电路欧姆定律|由部分电路欧姆定律可得：|I=\frac{U}{R}|适用于所考察状态下的欧姆电阻
    closed-ohm|闭合电路欧姆定律|由闭合电路欧姆定律可得：|I=\frac{\mathcal E}{R+r}|单电源稳恒放电、外电路等效为纯电阻
    terminal|路端电压|由路端电压公式可得：|U=\mathcal E-Ir|按电源放电方向取 I 为正
    series|串联电阻|由串联电路的特点可得：|R_{\mathrm{总}}=\sum_i R_i|
    parallel|并联电阻|由并联电路的特点可得：|\frac1{R_{\mathrm{总}}}=\sum_i\frac1{R_i}|
    junction|节点电流|由节点电流关系可得：|\sum I_{\mathrm{入}}=\sum I_{\mathrm{出}}|节点没有电荷积累
    power|电功率|由电功率公式可得：|P=UI|直流稳态负载，取电流进入较高电势端
    joule|焦耳定律|由焦耳定律可得：|Q=I^2Rt|电流、电阻恒定；Q 是焦耳热
    source-power|电源总功率|由电源的总功率公式可得：|P_{\mathrm{总}}=\mathcal EI|电源稳恒放电
    output-power|电源输出功率|由电源的输出功率公式可得：|P_{\mathrm{出}}=UI|U 为放电路端电压
    efficiency|电源效率|由电源效率公式可得：|\eta=\frac{P_{\mathrm{出}}}{P_{\mathrm{总}}}|电源稳恒放电且总功率非零
    motor|电动机能量关系|对电动机等非纯电阻用电器，由能量守恒定律可得：||电动机不宜用 U²/R 计算总电功率；若仅计线圈发热，输入电功率为机械输出功率与线圈热功率之和|UI=P_{\mathrm{机械}}+I^2R
    meter|电表内外接|根据电表内外接法的系统误差特点可知：||电流表内接时读数之比计入电流表内阻，测值偏大；外接时分母计入电压表分流，测值偏小
  `),chapter("magnetism","磁场","磁场与电磁感应","安培力与洛伦兹力",t`
    helix-pitch|螺旋轨迹的螺距|螺距是粒子一个回旋周期内沿磁场方向前进的距离：|p=\lvert v_{\parallel}\rvert T|均匀恒定磁场，粒子仅受磁场力，非相对论近似
    specific-charge|由加速与偏转测比荷|联立电场加速和磁场圆周运动方程可得：|\frac{\lvert q\rvert}{m}=\frac{2U}{B^2r^2}|从静止经电压大小 U 加速后，垂直射入匀强磁场；忽略其他力和相对论效应
    signed-curvature|由偏转方向判断电性|先由轨迹凹侧确定入射点向心力的方向，再与正电荷在该点的洛伦兹力方向比较。||偏转由匀强磁场的洛伦兹力产生，入射速度不平行于磁场
    ampere|安培力|由安培力公式可得：|F=BIL\sin\theta|匀强磁场中通电直导线，θ 为电流方向与磁场方向夹角
    ampere-direction|判断安培力方向|根据左手定则可判断安培力的方向。
    lorentz|洛伦兹力|由洛伦兹力公式可得：|F=\lvert q\rvert vB\sin\theta|θ 为速度与磁场方向夹角
    lorentz-direction|判断洛伦兹力方向|根据左手定则并结合电荷的正负判断洛伦兹力的方向。||按正电荷速度应用定则；负电荷取反
    no-work|洛伦兹力不做功|磁场对运动电荷的洛伦兹力不做功；若只有该力作用，粒子速率不变。
    centripetal|洛伦兹力提供向心力|当粒子垂直进入匀强磁场且仅受磁场力作用时，洛伦兹力提供向心力。
    force-equation|磁场圆周运动方程|由牛顿第二定律可得：|\lvert q\rvert vB=\frac{mv^2}{r}|垂直于匀强磁场的非相对论粒子，仅受磁场力作用
    radius|粒子圆轨道半径|由带电粒子的轨道半径公式可得：|r=\frac{mv}{\lvert q\rvert B}|非相对论近似，速度垂直于匀强磁场，且仅受磁场力作用；螺旋运动用垂直速度分量
    period|粒子运动周期|由带电粒子的运动周期公式可得：|T=\frac{2\pi m}{\lvert q\rvert B}|匀强磁场中无其他力，非相对论近似
    arc-time|圆弧运动时间|由圆心角与运动时间的关系可得：|t=\frac{\theta}{2\pi}T|匀速圆周运动，θ 取实际扫过的弧度
    geometry|轨迹几何关系|根据轨迹的几何关系可得：
    center|作图确定轨迹圆心|过入射点和出射点分别作当地速度方向的垂线，其交点为轨迹圆心。||两垂线重合时需结合弦的中点或其他轨迹信息定位
    tangent|轨迹相切临界|当粒子运动轨迹恰好与边界相切时，达到相应临界状态。||须由题给边界与运动方向确定切点和可达圆弧
    selector|速度选择器|根据速度选择器的平衡条件可得：|\lvert q\rvert E=\lvert q\rvert vB|速度垂直于磁场，电场力与磁场力反向，其他力忽略|v=\frac{E}{B}
  `),chapter("induction","电磁感应","磁场与电磁感应","电磁感应与互感",t`
    magnetic-damping|导体棒电磁阻尼力|联立切割电动势、感应电流与安培力公式可得阻力大小：|F=\frac{B^2L^2v}{R_{\mathrm{总}}}|水平或倾斜导轨上的闭合纯电阻回路；三方向相互垂直，忽略自感
    terminal-speed|恒力驱动导体棒的终端速度|当驱动力与电磁阻力平衡时，速度趋向：|v_{\infty}=\frac{F_0R_{\mathrm{总}}}{B^2L^2}|F₀ 为沿速度方向的恒定非磁合力，三方向相互垂直，R总 恒定且自感可忽略
    slide-power|电磁阻尼功率|匀强磁场中，克服安培力做功的功率等于闭合电路的焦耳热功率：|Fv=\mathcal EI=I^2R_{\mathrm{总}}|直导体垂直切割，回路无其他电源，忽略自感和储能变化
    flux|磁通量|由磁通量的定义式可得：|\Phi=BS\cos\theta|匀强磁场、平面线框，θ 为磁场与所选面积法线的夹角
    faraday|法拉第电磁感应定律|由法拉第电磁感应定律可得：|\lvert\bar{\mathcal E}\rvert=n\left\lvert\frac{\Delta\Phi}{\Delta t}\right\rvert|n 匝具有相同的每匝磁通量变化；此式为平均电动势的大小|\mathcal E=-n\frac{\mathrm d\Phi}{\mathrm dt}|感应电动势、FLD
    lenz|楞次定律|由楞次定律可判断感应电流方向。||感应电流产生的磁场阻碍引起它的磁通量变化||楞次、LCDL
    right-hand|右手定则|根据右手定则可判断切割磁感线时感应电动势的方向。||导体运动切割磁感线；闭合回路的实际电流还要考虑全回路电动势
    motional|切割磁感线电动势|由导体棒切割磁感线的电动势公式可得：|\mathcal E=BLv|匀强磁场中直导体、速度和磁场三者相互垂直；式中取电动势大小
    circuit|感应电流|由闭合电路欧姆定律可得：|I=\frac{\mathcal E}{R_{\mathrm{总}}}|闭合纯电阻回路，自感可忽略
    ampere|垂直情形的安培力|由安培力公式可得：|F=BIL|直导体与匀强磁场垂直；I 取大小
    charge|感应电荷量|由电荷量与磁通量变化的关系可得：|\lvert Q\rvert=\frac{n\lvert\Delta\Phi\rvert}{R_{\mathrm{总}}}|闭合回路总电阻恒定，自感可忽略，n 匝磁通变化相同；Q 为净通过的代数电荷量
    terminal|稳定速度|当导体棒维持稳定速度时，其沿运动方向的合力为零。||直轨上速度大小和方向均不变
    impulse|导体棒动量定理|对导体棒运动过程应用动量定理。
    conservation|电磁感应系统能量守恒|对电磁感应系统应用能量守恒定律。||明确外力做功、重力势能与动能变化，且计入焦耳热等能量转化
    work|安培力做功与电能|根据安培力做功与电能转化的关系可得：||典型导体棒发电模型中安培力做负功，克服安培力做的功对应机械能转化为电能
    self-induction|自感|根据自感现象的特点可知：||自感电动势阻碍电流的变化|\mathcal E_{\mathrm L}=-L\frac{\mathrm dI}{\mathrm dt}
  `),chapter("ac","交变电流与变压器","磁场与电磁感应","交变电流与电磁振荡",t`
    generator-peak|转动线圈电动势峰值|线圈绕垂直于磁场的轴匀速转动时，感应电动势峰值为：|\mathcal E_{\mathrm m}=NBS\omega|匀强磁场中 N 匝平面线圈，各匝面积相同
    generator-neutral|交流发电机中性面|线圈平面垂直于磁场时，磁通量取极值，瞬时感应电动势为零。||匀强磁场和匀速转动线圈，转轴垂直于磁场
    rms-definition|由等热效应求有效值|令同一电阻在一个周期内产生相同热量，可得：|I_{\mathrm{有效}}=\sqrt{\frac1T\int_0^T i^2(t)\,\mathrm dt}|周期电流通过恒定电阻；适用于包括非正弦波在内的周期波形
    instantaneous|正弦交变电流|由正弦式交变电流的瞬时值表达式可得：|i=I_{\mathrm m}\sin(\omega t+\varphi)|
    rms|正弦交流有效值|由正弦式交变电流的有效值公式可得：|I=\frac{I_{\mathrm m}}{\sqrt2}|适用于无直流分量的正弦波
    period|交流周期与频率|由交变电流的周期与频率关系可得：|T=\frac{1}{f}|
    transformer-voltage|变压器电压关系|由理想变压器的电压关系可得：|\frac{U_1}{U_2}=\frac{n_1}{n_2}|电压取有效值
    transformer-current|变压器电流关系|由单副线圈理想变压器的电流关系可得：|\frac{I_1}{I_2}=\frac{n_2}{n_1}|仅一个承载电流的副线圈；电流取有效值
    transformer-power|变压器功率关系|由理想变压器输入、输出功率的关系可得：|P_{\mathrm{入}}=P_{\mathrm{出}}|输出为所有副线圈的总有功功率
    line-power|输电线路功率损耗|由输电线路的功率损耗公式可得：|P_{\mathrm{损}}=I^2R_{\mathrm{线}}|I 为线路电流有效值；R线 为通路所含输电线的总电阻
    line-voltage|输电线路电压降|由输电线路的电压损失可得：|\Delta U=IR_{\mathrm{线}}|为线路纯电阻压降的有效值；仅在同相模型下可直接以两端电压有效值相减
    transmission|升压输电|根据升压输电降低线路损耗的原理可知：||在传输功率、功率因数和线路电阻给定时，升压降低线路电流
  `),chapter("em-waves","电磁振荡与电磁波","磁场与电磁感应","交变电流与电磁振荡",t`
    wave-boundary|过界面时的电磁波频率|频率由波源决定，波穿过静止界面时频率不变，波长随传播速度改变。|\frac{\lambda_1}{\lambda_2}=\frac{v_1}{v_2}|同一单频波跨越静止介质界面
    echo|电磁波回波测距|由电磁波往返路程可得目标距离：|s=\frac{v\Delta t}{2}|收发点重合，目标近似静止，往返路径近似相同且波速恒定
    lc-period|LC 振荡周期|由 LC 振荡电路的周期公式可得：|T=2\pi\sqrt{LC}|理想 LC 回路，电阻及辐射损耗可忽略
    light-speed|真空中的电磁波|由真空中的电磁波传播关系可得：|c=\lambda f|
    lc-energy|LC 能量转化|理想 LC 回路中电场能与磁场能相互转化，总能量保持不变。|\frac{q^2}{2C}+\frac12Li^2=E_{\mathrm{总}}|电阻和辐射损耗可忽略
  `),chapter("molecules","分子动理论与热学","热学","分子动理论",t`
    molecular-count-density|分子数密度|由单位体积内粒子数的定义可得：|n_0=\frac NV=\frac{\rho N_{\mathrm A}}M|物质成分均匀，ρ 和摩尔质量 M 采用一致单位
    single-molecule-mass|单个分子质量|由摩尔质量与阿伏加德罗常数可得：|m_0=\frac M{N_{\mathrm A}}|单一分子物种，M 为对应摩尔质量
    spacing|气体分子平均间距估算|按每个分子平均占有体积估算相邻分子间距的数量级：|d\sim\sqrt[3]{\frac VN}|宏观均匀气体；结果是间距数量级
    amount|物质的量|由物质的量的定义式可得：|n=\frac{m}{M}|M 为摩尔质量，单位须与 m 一致
    avogadro|阿伏加德罗常数|由阿伏加德罗常数的关系可得：|N=nN_{\mathrm A}|先明确所数的微粒种类
    temperature|温度换算|由热力学温度与摄氏温度的关系可得：|\frac{T}{\mathrm K}=\frac{t}{^\circ\mathrm C}+273.15|热力学表达式用开尔文温度
    thermal-motion|分子热运动|温度越高，分子热运动越剧烈。||温度是分子平均动能的标志，不能由单个分子的快慢判断整体温度
    brownian|布朗运动|悬浮微粒的布朗运动反映周围分子的无规则运动。||可观察到的轨迹对应悬浮微粒
  `),chapter("thermo","气体与热力学","热学","气体定律与气缸",t`
    adiabatic|绝热过程内能变化|绝热过程中没有热量交换，内能变化等于外界对系统所做的功：|\Delta U=W|以系统吸热、外界对系统做功为正
    isochoric|刚性容器的加热|容积不变且只有体积功时，系统吸收的热量等于内能增加量：|\Delta U=Q|封闭刚性容器，无电功、搅拌功等其他功
    cycle|热力学循环|经过一个完整循环后系统回到初态，内能变化等于零：|\Delta U=0,\quad W+Q=0|按完整循环核算，W 仍为外界对系统的净功
    pv-area|压强—体积图像做功|气体准静态膨胀时，对外做功等于 p–V 图像下的有向面积：|W_{\mathrm{对外}}=\int_{V_1}^{V_2}p\,\mathrm dV|图中 p 为准静态过程中气体的边界压强，压缩时积分为负
    ideal-gas|理想气体状态方程|由理想气体状态方程可得：|pV=nRT|p 为绝对压强，T 为热力学温度
    combined|一定质量理想气体状态关系|对一定质量的理想气体，有：|\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}|两状态物质的量相同
    boyle|玻意耳定律|由玻意耳定律可得：|p_1V_1=p_2V_2|一定质量的理想气体，等温过程
    charles|查理定律|由查理定律可得：|\frac{p_1}{T_1}=\frac{p_2}{T_2}|一定质量的理想气体，等容过程
    gay-lussac|盖-吕萨克定律|由盖-吕萨克定律可得：|\frac{V_1}{T_1}=\frac{V_2}{T_2}|一定质量的理想气体，等压过程
    hydrostatic|液柱压强差|由液柱产生的压强公式可得：|\Delta p=\rho gh|静止液体密度均匀，h 为两处竖直高度差
    piston|活塞受力平衡|由活塞的受力平衡条件可得：||明确是否静止或匀速；按模型纳入两侧压强、重力、摩擦及外力
    first-law|热力学第一定律|由热力学第一定律可得：|\Delta U=W+Q|W 为外界对系统所做的功，Q 为系统吸收的热量，两者均带正负号；系统向外做功或放热时相应量为负||热一、RLDYDL
    isobaric-work|等压过程气体做功|对准静态等压过程，由气体对外做功的关系可得：|W_{\mathrm{对外}}=p\Delta V|气体压强 p 恒定，膨胀时对外做功为正；此做功与第一定律中的 W 符号相反
    engine|热机效率|由热机效率的定义式可得：|\eta=\frac{W_{\mathrm{有效}}}{Q_{\mathrm{吸}}}|按完整循环计算，Q吸 为从热源吸收的热量
    second-law|热力学第二定律|根据热力学第二定律可知：||热量不能自发地从低温物体传到高温物体
    internal-energy|理想气体内能|对一定质量的理想气体，内能仅与温度有关。
  `),chapter("geometric-optics","几何光学","光学","几何光学（反射折射）",t`
    thin-lens|薄透镜成像方程|由薄透镜近轴成像关系可得：|\frac1f=\frac1u+\frac1v|近轴薄透镜；实物 u 为正、实像 v 为正、虚像 v 为负；会聚镜 f 为正
    magnification|薄透镜横向放大率|由近轴光线的几何关系可得：|M=\frac{y'}y=-\frac vu|采用实物距、实像距为正的符号约定，M 为负表示倒立
    apparent-depth|水下物体的视深|从空气近乎垂直向下观察时，由近轴折射可得视深：|h'=\frac{n_{\mathrm{空气}}}{n_{\mathrm{水}}}h|平面界面、小角观察，h 为物体至界面的实际垂直深度
    reflection|反射定律|由光的反射定律可得：|i=r|两角均从法线量起
    snell|折射定律|由光的折射定律可得：|n_1\sin i=n_2\sin r|两角均从法线量起
    index|折射率|由介质折射率的定义式可得：|n=\frac cv|v 为该频率光在介质中的相速度
    critical-angle|全反射临界角|由全反射的临界角关系可得：|\sin C=\frac{n_2}{n_1}|由高折射率介质射向低折射率介质，入射角大于临界角时发生全反射
    dispersion|光的色散|根据光的色散规律可知：||在普通玻璃的可见光正常色散区，紫光的折射率大于红光
  `),chapter("wave-optics","波动光学","光学","波动光学（干涉衍射偏振）",t`
    bright-fringe|双缝亮纹条件|同相双缝到某点的波程差为整波长时，振动加强：|\Delta r=k\lambda,\quad k=0,1,2,\ldots|在同一均匀介质传播，两束光相干且振动方向存在共同分量；Δr 取大小
    malus|理想检偏器透射光强|线偏振光经过理想检偏器时，透射光强为：|I=I_0\cos^2\theta|θ 为入射振动方向与检偏器透振轴的夹角，I₀ 为入射线偏振光光强
    single-slit|单缝衍射暗纹|远场单缝衍射第 m 级暗纹满足：|a\sin\theta=m\lambda,\quad m=1,2,\ldots|单色平面波正入射，采用夫琅禾费近似；a 为缝宽，θ 取偏离中央方向的角度大小
    double-slit|双缝干涉条纹间距|由双缝干涉条纹间距公式可得：|\Delta x=\frac{L\lambda}{d}|远屏小角近似，L 为双缝到屏的距离，d 为双缝间距
    interference|光的干涉条件|由光的干涉条件可知：||频率相同、相位差稳定，两波在观察处有同方向的振动分量
    diffraction|明显衍射的条件|当孔或障碍物的尺寸与光的波长相近或更小时，衍射现象明显。
    polarisation|光的偏振|根据光的偏振现象可知：||光是横波
    dark-fringe|双缝暗纹条件|对于同相、等强的双缝光源，暗纹处的波程差满足：|\Delta r=\left(k+\frac12\right)\lambda,\quad k=0,1,2,\ldots|同一均匀介质，Δr 取几何波程差大小，λ 为介质中波长
  `),chapter("relativity","狭义相对论","近代物理","狭义相对论",t`
    lorentz-factor|洛伦兹因子|由两惯性系的相对速率可得洛伦兹因子：|\gamma=\frac{1}{\sqrt{1-v^2/c^2}}|v 为两惯性系相对速率且小于 c
    light-invariance|真空光速不变|光在真空中的速率在各惯性系中均为 c。||比较的是惯性参考系对真空光速的测量
    time-dilation|时间膨胀|由狭义相对论的时间膨胀关系可得：|\Delta t=\frac{\Delta\tau}{\sqrt{1-v^2/c^2}}|Δτ 为两事件在同地发生的惯性系测得的固有时
    length-contraction|长度收缩|由狭义相对论的长度收缩关系可得：|L=L_0\sqrt{1-v^2/c^2}|L₀ 在物体静止系中沿运动方向测量；L 需在观察者系同时测量两端位置
  `),chapter("photoelectric","光电效应与波粒二象性","近代物理","光电效应与波粒",t`
    slope|遏止电压图像的斜率|整理光电效应方程，可由遏止电压随频率变化的直线斜率求普朗克常量：|U_{\mathrm c}=\frac he\nu-\frac{W_0}e|同一光电阴极且频率不低于截止频率，U꜀ 取大小
    intensity|饱和光电流与光强|在其他条件相同的情况下，入射光越强，饱和光电流通常越大。||同频率且超过截止频率，同一阴极，处于饱和收集与线性光强响应区
    quantum|光子能量|由普朗克能量子关系可得：|E=h\nu|
    momentum|光子动量|由光子动量公式可得：|p=\frac h\lambda|真空中光子
    einstein|爱因斯坦光电效应方程|由爱因斯坦光电效应方程可得：|h\nu=W_0+E_{\mathrm{k,max}}|单光子外光电效应，W₀ 为该材料的逸出功
    threshold|截止频率|由光电效应的截止频率关系可得：|W_0=h\nu_0|
    stopping|遏止电压|由遏止电压与最大初动能的关系可得：|eU_{\mathrm c}=E_{\mathrm{k,max}}|e 与 Uc 均取大小，电场阻止光电子到达对极
    de-broglie|德布罗意波长|由德布罗意波长公式可得：|\lambda=\frac hp|p 为粒子动量的大小
    occurrence|光电效应发生条件|根据光电效应的发生条件可知：|\nu\ge\nu_0|单光子外光电效应
  `),chapter("atomic","原子结构与能级跃迁","近代物理","原子结构与能级",t`
    rydberg|氢原子谱线波长|由氢原子能级差可得真空谱线波长：|\frac1\lambda=R_{\mathrm H}\left(\frac1{n_{\mathrm{低}}^2}-\frac1{n_{\mathrm{高}}^2}\right)|两个束缚能级，n高 大于 n低，忽略精细结构与反冲
    excitation|碰撞激发阈值|碰撞激发需要入射粒子能够向原子传递至少一个相应的能级差。||真实阈值还须满足动量守恒；简单估算忽略原子的反冲能
    transition|能级跃迁条件|由能级跃迁条件可得：|h\nu=\lvert E_m-E_n\rvert|忽略原子反冲，适用于两个束缚能级间的单光子跃迁
    hydrogen|氢原子能级|由氢原子的能级公式可得：|E_n=\frac{E_1}{n^2},\quad n=1,2,3,\ldots|以电离极限为能量零点，E₁ 约为 −13.6 eV
    emission|高能级向低能级跃迁|氢原子由高能级向低能级跃迁并发生辐射时，向外发射光子。
    absorption|低能级向高能级跃迁|氢原子由低能级向高能级发生单光子跃迁时，吸收与能级差相应的光子。
    photon-wavelength|光子能量与波长|由光子的能量与波长关系可得：|E=\frac{hc}{\lambda}|λ 取真空波长
    ionization|最小电离能|根据能量守恒定律可求得电离所需的最小能量：|E_{\mathrm{电离,min}}=0-E_n|初态为束缚能级，忽略反冲，以电离极限为零能
  `),chapter("nuclear","原子核与核反应","近代物理","原子核与衰变",t`
    activity|放射性核素活度|未衰变核数越多，短时间内单位时间发生的平均衰变次数越多：|\mathcal A=\lambda N,\quad\lambda=\frac{\ln 2}{T_{1/2}}|单一放射性核素，活度单位为 Bq
    binding-mass|原子核结合能|由自由核子与原子核的静质量差可得结合能：|E_{\mathrm{结合}}=[Zm_{\mathrm p}+(A-Z)m_{\mathrm n}-m_{\mathrm{核}}]c^2|使用裸核质量以及自由质子、中子的静质量；若用原子质量须统一电子质量口径
    beta-minus|β⁻ 衰变的核素变化|β⁻ 衰变中，母核的质量数不变，子核的电荷数增加 1。||核反应式同时计入电子与反电子中微子
    nucleons|质量数守恒|根据核反应中的质量数守恒可得：|\sum A_{\mathrm{反应前}}=\sum A_{\mathrm{反应后}}|计入方程中各生成物的质量数和系数
    charge|电荷数守恒|根据核反应中的电荷数守恒可得：|\sum Z_{\mathrm{反应前}}=\sum Z_{\mathrm{反应后}}|电子的电荷数为 −1，正电子为 +1
    half-life|半衰期|由放射性衰变的半衰期规律可得：|N=N_0\left(\frac12\right)^{t/T_{1/2}}|单一放射性核素；公式表示大量原子核未衰变数的统计规律
    rest-energy|静能|由爱因斯坦质能关系可得：|E_0=mc^2|m 为静质量
    mass-defect|核反应能量|由质量亏损与核反应释放能量的关系可得：|Q=\Delta m c^2|Δm 取反应前总静质量减反应后总静质量；反应两侧使用一致的质量口径
    binding|比结合能|由比结合能的定义式可得：|\varepsilon=\frac{E_{\mathrm{结合}}}{A}|A 为核的质量数
  `),chapter("experiments","物理实验与数据处理","物理图像与标注","实验与数据处理",t`
    ticker-speed|纸带测中点速度|用相邻前后两点的位移估算中间计数点的瞬时速度：|v_i\approx\frac{x_{i+1}-x_{i-1}}{2T}|相邻计数点等时，运动在采样间隔内接近匀变速；若加速度恒定则取等号
    ticker-pairs|六段纸带逐差求加速度|将相隔三个时段的位移成对相减并求平均：|a=\frac{(s_4+s_5+s_6)-(s_1+s_2+s_3)}{9T^2}|六段连续等时位移，每一段时长 T；加速度近似恒定
    fit-units|拟合斜率的单位|斜率的单位由纵轴单位除以横轴单位给出。||先核对绘图使用的是原量、缩放量还是变量的幂次
    fit-intercept|用截距检查模型|将拟合截距与理论预期比较，分析零点偏移或模型遗漏因素。||截距可能受测量范围和随机误差影响，不凭一次拟合直接断定系统误差
    mean-reading|重复测量的平均值|由独立读数的算术平均值估计被测量：|\bar x=\frac1n\sum_{i=1}^{n}x_i|各次测量精度相同，测量对象稳定，已处理可识别的系统误差
    video-scale|视频测量的时空标定|将像素位移按标尺换成实际位移，并按帧率换成时间间隔：|s=\frac{s_{\mathrm{标尺}}}{p_{\mathrm{标尺}}}\Delta p,\quad t=\frac{n}{f_{\mathrm{帧}}}|标尺与运动位于同一平面，透视畸变可忽略，帧率恒定，n 为两帧序号之差
    meter-zero|仪器零点修正|按同一量程测定零点读数，用观测值减去零点读数：|x=x_{\mathrm{读}}-x_0|零点偏差可近似视为恒定加性误差
    principle|根据实验原理|根据实验原理可得：
    measurements|由实验数据|根据实验测量数据可知：
    repeat|多次测量取平均|为减小偶然误差，进行多次独立测量并取平均值。
    systematic|修正系统误差|为减小系统误差，应对实验方案或数据修正方法进行改进。
    differences|实验逐差法|由逐差法可得：
    slope|图像斜率|由图像的斜率可得：
    intercept|图像纵轴截距|由图像的纵轴截距可得：
    area|图像有向面积|根据图像所围的有向面积可得：
    fit|线性拟合|根据实验数据进行线性拟合。
    relative-error|相对误差|由相对误差公式可得：|\delta=\frac{\lvert x-x_{\mathrm{参考}}\rvert}{\lvert x_{\mathrm{参考}}\rvert}\times100\%|参考值非零；此处取相对误差的大小
    controlling|控制变量法|根据控制变量法，保持其他因素不变，考查所选变量的影响。
    substitution|等效替代法|根据等效替代法：
    conversion|转换法|根据转换法：
    interpretation|判断实验结果|根据实验结果可以判断：
    uncertainty|误差允许范围|在实验误差允许的范围内，
  `),chapter("mathematics","数学辅助用语","物理图像与标注","数学辅助用语",t`
    radian|弧度与弧长|按弧度定义可将圆弧长度写为：|s=r\theta|θ 采用弧度，且 s 与 θ 采用相应的正负方向约定
    small-angle|小角度近似|角度很小时，可用一阶小量近似三角函数：|\sin\theta\approx\theta,\quad \tan\theta\approx\theta|θ 用弧度表示，近似误差须低于题目允许范围
    inequality-domain|方程求解后的范围检验|把候选解代回原式，并检查分母、根号和物理量的取值范围。||使用平方、约分或消去变量等步骤后须特别核对增根和漏解
    components|正交分解|将矢量在所选坐标系中正交分解，得到：|\begin{cases}A_x=A\cos\theta\\ A_y=A\sin\theta\end{cases}|θ 从 x 轴正向转向矢量方向；各分量是带符号的投影
    magnitude|矢量的大小|由正交分量可得矢量的大小：|A=\sqrt{A_x^2+A_y^2}|
    slope|直线斜率|由图像的斜率可得：|k=\frac{y_2-y_1}{x_2-x_1}|横坐标差非零，注意横纵轴物理量的单位与比例尺
    quadratic|一元二次方程|根据一元二次方程的求根公式可得：|x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}|a 非零，求实根需判别式非负，并按物理约束筛选
    discriminant|判别式条件|由判别式条件可得：|\Delta=b^2-4ac\ge0|方程确为一元二次方程且需存在实根
    extrema|极值检验|由极值条件筛选候选值，并比较定义域的边界值。
    triangle|勾股定理|根据直角三角形的几何关系可得：|c^2=a^2+b^2|c 为斜边
    similar|相似三角形|根据相似三角形对应边成比例的关系可得：
    units|量纲与单位检验|将计算结果换算为所需单位，并检验方程各项的量纲。
  `);const e=[["object","研究对象与过程",[["single","以……为研究对象。"],["system","以……组成的系统为研究对象。"],["during","在……运动过程中。"],["from-to","从……到……的过程中。"],["whole","对物体的全过程进行分析。"],["stages","将运动过程划分为以下几个阶段。"],["initial-velocity","设……的初速度为……。"],["duration","设……所经历的时间为……。"],["positive","取……方向为正方向。"],["reference","选取……为零势能参考平面。"],["coordinates","建立如图所示的直角坐标系。"],["assume","不妨设……。"]]],["relation","规律引用与方程建立",[["derived","由……可得"],["known","根据……可知"],["given","由题意可知"],["conditions","由题给条件可得"],["geometry","由几何关系可得"],["kinematics","由运动学关系可得"],["constraint","由约束条件可得"],["boundary","由边界条件可得"],["symmetry","根据对称性可知"],["relative","根据相对运动关系可得"],["continuity","根据连续性条件可得"],["analysis","结合上述分析，有"],["that-is","即"],["then","则"],["therefore","故"],["because","又因为"],["similarly","同理可得"],["further","进一步可得"]]],["derivation","方程推导与计算",[["combine","联立上述各式，解得"],["combine-numbered","联立①②两式，解得"],["substitute-numbered","将①式代入②式，整理得"],["from-numbered","由③式可得"],["values","将已知数据代入，解得"],["simplify","化简可得"],["rearrange","整理可得"],["subtract","两式相减可得"],["divide","两式相比可得"],["eliminate","消去中间变量可得"],["square","对上式两边平方可得"],["roots","根据一元二次方程的求根公式可得"],["each","分别代入各组数据，得到"],["verify","将结果代入原式进行检验"]]],["critical","临界条件与极值问题",[["just","当……恰好……时"],["maximum","当……达到最大值时"],["minimum","当……达到最小值时"],["zero","当……恰好为零时"],["equal-speed","当两物体速度相等时"],["distance","当两物体间距达到极值时"],["separate","当两物体恰好分离时"],["pass","当物体恰好通过……时"],["track","当物体恰好不脱离轨道时"],["tangent","当轨迹恰好与边界相切时"],["critical","此时达到相应的临界状态"],["extremum","由极值条件可得"],["range","结合物理意义确定取值范围"],["discriminant","由判别式条件可得：",t`\Delta\ge0`,"一元二次方程需有实根时，按物理约束进一步检验"]]],["cases","分类讨论",[["first","情况一："],["second","情况二："],["third","情况三："],["when","当……时，有"],["if","若……，则"],["otherwise","若……不成立，则"],["discuss","分别讨论以下几种情况。"],["suppose","假设……，则"],["valid","经检验，假设成立。"],["invalid","经检验，假设不成立。"],["reject-conditions","该解不满足题设条件，舍去。"],["reject-meaning","该解不符合实际物理意义，舍去。"],["summary","综上所述。"]]],["conclusion","答案与结论",[["acceleration","所以，物体的加速度大小为……。"],["direction","方向为……。"],["motion","物体的运动方向为……。"],["magnitude","所求物理量的大小为……。"],["negative","负号表示方向与规定的正方向相反。"],["time","因此，所求时间为……。"],["maximum","故其最大值为……。"],["minimum","故其最小值为……。"],["range","所以，其取值范围为……。"],["state","此时系统处于……状态。"],["final","结合题设条件，最终结果为"],["answer","答："]]]],r=e.flatMap(([t,a,e])=>e.map(([e,r,m,i])=>({id:"common."+t+"."+e,title:r,phrase:r,subcategory:a,keywords:[a],...m?{latex:m,conditions:[i]}:{}})));a.unshift({id:"common",title:"标答通用用语",module:"物理图像与标注",topic:"解题通用用语",entries:r});const textLine=t=>({text:t}),equation=t=>({latex:t,numbered:!0}),m=[{id:"template.calculation",title:"常规计算题",lines:[textLine("（1）以……为研究对象。"),textLine("由……可得："),{latex:t`\text{【公式编辑区域】}`},textLine("代入数据，解得："),textLine("【结果编辑区域】")]},{id:"template.stages",title:"多过程问题",lines:[textLine("第一阶段："),textLine("对……过程，由……可得："),equation(t`\text{【第一阶段方程】}`),textLine("第二阶段："),textLine("对……过程，由……可得："),equation(t`\text{【第二阶段方程】}`),{text:"联立{式1}{式2}两式，解得：",refs:[2,5]},textLine("【结果】")]},{id:"template.dynamics",title:"受力分析与动力学",lines:[textLine("对……进行受力分析，如图所示。"),textLine("取……方向为正方向。"),textLine("若适用牛顿第二定律，沿所选方向列式："),{latex:t`\sum F_x=ma_x`},textLine("结合题设条件，解得："),textLine("【结果】")]},{id:"template.critical",title:"临界与极值问题",lines:[textLine("当……恰好……时，达到临界状态。"),textLine("由临界条件可得："),equation(t`\text{【临界方程】}`),textLine("由……可得："),equation(t`\text{【物理方程】}`),{text:"联立{式1}{式2}两式，解得：",refs:[2,4]},textLine("【临界值及取值范围】")]},{id:"template.cases",title:"分类讨论题",lines:[textLine("情况一：当……时"),textLine("【分析与推导】"),textLine("情况二：当……时"),textLine("【分析与推导】"),textLine("综上所述："),textLine("【分段结果】")]},{id:"template.induction",title:"电磁学综合题",lines:[textLine("根据题设，选用楞次定律或右手定则判断感应电流方向。"),textLine("由法拉第电磁感应定律可得："),equation(t`\text{【电动势方程】}`),textLine("若可应用闭合电路欧姆定律，有："),equation(t`\text{【电流方程】}`),textLine("由适用的安培力公式可得："),equation(t`\text{【安培力方程】}`),textLine("再结合适用的动力学规律或能量关系求解。")]},{id:"template.momentum-energy",title:"动量与能量综合题",lines:[textLine("对……过程，核对动量守恒条件后列式："),equation(t`\text{【动量方程】}`),textLine("对……过程，选用适用的动能定理或能量关系："),equation(t`\text{【能量方程】}`),{text:"联立{式1}{式2}两式，解得：",refs:[1,3]},textLine("【结果】")]}],i={"energy.kinetic-theorem":"dn","newton.second":"n2","momentum.theorem":"dl","momentum.conservation":"dlsh","energy.mechanical-conservation":"jx","energy.total-conservation":"nl","common.relation.geometry":"jh","common.derivation.combine":"ll","common.derivation.values":"dr","common.critical.just":"lj","common.cases.summary":"zs"},c={"newton.second":[{id:"xy-components",title:"直角坐标分量式（同一惯性系）",latex:t`\begin{cases}\sum F_x=ma_x\\ \sum F_y=ma_y\end{cases}`}],"momentum.conservation":[{id:"one-dimension",title:"一维双物体式（速度带正负号）",latex:t`m_1v_1+m_2v_2=m_1v_1'+m_2v_2'`}],"electrostatics.uniform-field":[{id:"arbitrary-displacement",title:"匀强场夹角式（d_AB 为位移大小）",latex:t`U_{AB}=E\,d_{AB}\cos\theta`}]},n=a.flatMap(t=>t.entries);for(const l of n)i[l.id]&&(l.code=i[l.id]),c[l.id]&&(l.variants=c[l.id]);const s=new Map([["kinematics.velocity-time",["匀变速直线运动","运动与受力","velocity",[["读图与取方向","标出初速度、计时起点和正方向。先判断加速度在考察阶段内是否恒定。"],["确定已知量与目标","速度和加速度带符号。计算前统一换算为 m/s、m/s² 和 s。"],["列速度关系式","速度—时间图的斜率是加速度，纵截距是初速度。",t`v=v_0+at`],["联立位移关系式","若题目还给出位移，选用相同时间区间的关系式。",t`x-x_0=v_0t+\frac12 at^2`],["检查结果","根据末速度符号说明运动方向。涉及刹车时，核对所求时刻是否已经超过停车时刻。"]]]],["kinematics.displacement-time",["匀变速位移与图像面积","运动与受力","displacement",[["确定起点和正方向","横轴取从起点开始的时间，速度沿正方向取正。"],["用图像求位移","位移等于速度—时间图与时间轴围成的有向面积。",t`\Delta x=v_0t+\frac12 at^2`],["检查路程","若速度经过零点，时间轴下方贡献负位移。求路程时，在零点分段并将各段位移取绝对值再相加。"]]]],["kinematics.free-fall",["自由落体与落地时间","运动与受力","free-fall",[["建立模型","物体从静止释放。在空气阻力可忽略的条件下，取释放点为原点，竖直向下为正。"],["列位移方程","重力加速度的方向竖直向下，初速度为零。",t`h=\frac12gt^2`],["求落地时间","将落差与重力加速度换成一致单位，选取非负的运动时间。",t`t=\sqrt{\frac{2h}{g}}`],["求落地速度","用落地时刻代入速度公式，注明速度方向竖直向下。",t`v=gt`]]]],["projectile.trajectory",["平抛运动与落点","运动与受力","projectile",[["建立坐标系","取抛出点为原点，水平方向沿初速度，竖直方向向下。忽略空气阻力。"],["分解运动","水平做匀速运动，竖直从静止开始做自由落体。",t`x=v_0t,\qquad y=\frac12gt^2`],["求轨迹与落点","消去共同时间得到轨迹。已知落差时，先求下落时间，再代入水平位移式。",t`y=\frac{gx^2}{2v_0^2}`]]]],["newton.second",["受力图与牛顿第二定律","运动与受力","newton",[["选研究对象并画受力图","逐一标出实际作用在对象上的力，辨别作用点和方向。"],["选轴并分解","优先沿加速度方向取轴。把各力投影到同一坐标轴，按规定方向取正负号。"],["沿轴列式","将所选方向的各力代数相加，等于质量与该方向加速度的乘积。",t`\sum F_x=ma_x`],["检查模型","根据是否滑动选用对应的摩擦力关系，并检查所求加速度的方向与假设。"]]]],["newton.rough-incline",["斜面下滑与摩擦","运动与受力","rough-incline",[["画受力图与坐标轴","物体已经沿固定斜面向下滑动。沿斜面向下为正，滑动摩擦力沿斜面向上。"],["求支持力与摩擦力","物体在垂直斜面的方向没有加速度。",t`N=mg\cos\theta,\qquad f_{\mathrm k}=\mu_{\mathrm k}N`],["沿斜面列式","重力沿斜面分量减去摩擦力，得到沿轴合力。",t`mg\sin\theta-\mu_{\mathrm k}mg\cos\theta=ma`],["解释加速度","若 a 为负，表示加速度沿斜面向上，当前沿斜面向下的速度在减小。"]]]],["energy.kinetic-theorem",["合功与动能变化","功与碰撞","kinetic",[["确定对象和始末状态","标出两状态的速率与所考察的位移。逐一判断各力做正功、负功或零功。"],["列动能定理","各力所做功的代数和等于动能的变化。",t`W_{\mathrm{合}}=\frac12mv_2^2-\frac12mv_1^2`],["求解并检查","取符合物理意义的非负速率。若需要速度方向，结合运动条件另行判断。"]]]],["momentum.inelastic-speed",["一维完全非弹性碰撞","功与碰撞","inelastic-collision",[["选系统、正方向和碰撞时段","两物体组成系统。检查沿运动直线的外力冲量相对可忽略，速度按同一正方向取值。"],["列守恒方程","完全非弹性碰撞后，两物体具有相同速度。",t`m_1v_1+m_2v_2=(m_1+m_2)v'`],["求共同速度","用总动量除以总质量。",t`v'=\frac{m_1v_1+m_2v_2}{m_1+m_2}`],["检查方向与动能","符号给出共同速度方向。若题目求动能损失，用碰前总动能减去碰后总动能。"]]]],["circuits.ohm",["读电路图与欧姆定律","电路与电磁","ohm",[["识别元件与电压测量位置","沿接线找出目标电阻的两个端点。确认读到的是这个电阻两端的电压。"],["确定电流关系","串联各元件电流相同，并联各支路两端电压相同。根据题图判断可用的关系。"],["列欧姆定律","对同一个欧姆电阻列式，将已知量换算为 V、Ω 或 A。",t`I=\frac UR`],["检查量级与方向","核对单位和结果量级。电流方向按电势由高到低穿过该电阻。"]]]],["induction.magnetic-damping",["导体棒切割与电磁阻尼","电路与电磁","magnetic-damping",[["识别闭合回路与切割方向","选定有效棒长。在棒、速度和匀强磁场三者互相垂直时，按右手定则判断电动势方向。"],["联立电动势和电流","对闭合纯电阻回路，忽略自感，电流由回路总电阻决定。",t`\mathcal E=BLv,\qquad I=\frac{\mathcal E}{R_{\mathrm{总}}}`],["求安培力","用左手定则核对安培力沿棒的运动反方向。",t`F=BIL=\frac{B^2L^2v}{R_{\mathrm{总}}}`],["检查功率","仅有该电源、忽略储能变化时，克服安培力的机械功率等于回路焦耳热功率。",t`Fv=I^2R_{\mathrm{总}}`]]]],["oscillation.pendulum",["单摆周期与摆长","振动、波与光","pendulum",[["识别摆长与周期","摆长从悬点量到摆球质心。多次全振动计时后，用总时间除以全振动次数。"],["列小角度周期公式","适用于轻绳、近似质点和小摆角，忽略阻尼。",t`T=2\pi\sqrt{\frac{\ell}{g}}`],["由周期反求摆长","读图或实验读出周期后，可用下面的式子反求摆长。",t`\ell=g\left(\frac{T}{2\pi}\right)^2`],["检查单位","周期用秒，摆长用米，重力加速度用 m/s²。"]]]],["waves.speed",["读波形图求波速","振动、波与光","wave-speed",[["从波形图读波长","在同一时刻的位移—位置图上，量相邻同相点的距离，例如相邻两个波峰。"],["读周期或频率","从同一质点的位移—时间图读取一次完整振动的时间。",t`f=\frac1T`],["计算传播速率","将波长和周期换算为米和秒。",t`v=\lambda f=\frac{\lambda}{T}`]]]],["geometric-optics.thin-lens",["薄透镜成像与光路图","振动、波与光","thin-lens",[["标出光心、焦点和物距","从光心量距离。采用实物距为正、实像距为正、虚像距为负的约定。"],["应用薄透镜公式","适用于近轴光线。先统一物距和焦距的单位，再求像距。",t`\frac1f=\frac1u+\frac1v`],["核对像的位置与性质","用作图验证交点。透镜后的折射光线直接相交形成实像，反向延长线相交形成虚像。"],["判断放大与倒正","在上述符号约定下，放大率的绝对值表示大小比例，负号表示倒立。",t`M=-\frac vu`]]]],["geometric-optics.snell",["界面折射与全反射判断","振动、波与光","snell",[["画法线并标角","入射角与折射角均从界面法线量起，并区分入射介质和出射介质。"],["列折射关系","用对应介质的折射率求折射角。",t`n_1\sin i=n_2\sin r`],["检查是否全反射","光从高折射率介质射向低折射率介质，且入射角大于临界角时发生全反射。",t`\sin C=\frac{n_2}{n_1}\quad(n_1>n_2)`]]]]].map(([t,[a,e,r,m]])=>[t,{title:a,group:e,calculationId:r,steps:m.map(([t,a,e])=>({title:t,text:a,latex:e,numbered:!!e}))}]));GW.physicsSolutionData={chapters:a,templates:m,lessonTypes:s};const o=GW.materialRegistry;if(o)for(const l of n.concat(m))o.record("solution:"+l.id,"src/core/physics-solution-data.js",!0)})();