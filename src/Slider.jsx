import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import styles from './Slider.module.css';

// تسجيل الإضافات الخاصة بـ GSAP
gsap.registerPlugin(ScrollTrigger, Draggable);

// لقد قمت بإضافة عدة صور هنا لجعل السلايدر يعمل بشكل جيد
// في تطبيق حقيقي، هذا قد يأتي كـ "prop" للمكون
const cardImages = [
  'https://assets.codepen.io/16327/portrait-number-01.png',
  'https://assets.codepen.io/16327/portrait-number-02.png',
  'https://assets.codepen.io/16327/portrait-number-03.png',
  'https://assets.codepen.io/16327/portrait-number-04.png',
  'https://assets.codepen.io/16327/portrait-number-05.png',
];

const Slider = () => {
  // نستخدم Refs للوصول إلى عناصر الـ DOM مباشرة، وهو ما تحتاجه GSAP
  const galleryRef = useRef(null);
  const cardsRef = useRef(null);
  const dragProxyRef = useRef(null);
  const nextBtnRef = useRef(null);
  const prevBtnRef = useRef(null);

  // نستخدم ref لـ "iteration" حتى تحتفظ بقيمتها بين كل "render"
  const iteration = useRef(0);

  useEffect(() => {
    // --- بداية منطق GSAP ---
    // الكود الأصلي الخاص بك، مع تعديلات طفيفة ليعمل مع Refs

    // نحصل على "البطاقات" من "children" الخاص بـ cardsRef
    const cards = gsap.utils.toArray(cardsRef.current.children);
    gsap.set(cards, { xPercent: 400, opacity: 0, scale: 0 });

    const spacing = 0.1;
    const snapTime = gsap.utils.snap(spacing);

    const animateFunc = (element) => {
      const tl = gsap.timeline();
      tl.fromTo(
        element,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          zIndex: 100,
          duration: 0.5,
          yoyo: true,
          repeat: 1,
          ease: 'power1.in',
          immediateRender: false,
        }
      ).fromTo(
        element,
        { xPercent: 400 },
        { xPercent: -400, duration: 1, ease: 'none', immediateRender: false },
        0
      );
      return tl;
    };

    const buildSeamlessLoop = (items, spacing, animateFunc) => {
      let overlap = Math.ceil(1 / spacing);
      let startTime = items.length * spacing + 0.5;
      let loopTime = (items.length + overlap) * spacing + 1;
      let rawSequence = gsap.timeline({ paused: true });
      let seamlessLoop = gsap.timeline({
        paused: true,
        repeat: -1,
        onRepeat() {
          this._time === this._dur && (this._tTime += this._dur - 0.01);
        },
      });
      let l = items.length + overlap * 2;
      let time, i, index;

      for (i = 0; i < l; i++) {
        index = i % items.length;
        time = i * spacing;
        rawSequence.add(animateFunc(items[index]), time);
        i <= items.length && seamlessLoop.add('label' + i, time);
      }

      rawSequence.time(startTime);
      seamlessLoop
        .to(rawSequence, {
          time: loopTime,
          duration: loopTime - startTime,
          ease: 'none',
        })
        .fromTo(
          rawSequence,
          { time: overlap * spacing + 1 },
          {
            time: startTime,
            duration: startTime - (overlap * spacing + 1),
            immediateRender: false,
            ease: 'none',
          }
        );
      return seamlessLoop;
    };

    const seamlessLoop = buildSeamlessLoop(cards, spacing, animateFunc);
    const playhead = { offset: 0 };
    const wrapTime = gsap.utils.wrap(0, seamlessLoop.duration());

    const scrub = gsap.to(playhead, {
      offset: 0,
      onUpdate() {
        seamlessLoop.time(wrapTime(playhead.offset));
      },
      duration: 0.5,
      ease: 'power3',
      paused: true,
    });

    const progressToScroll = (progress) =>
      gsap.utils.clamp(
        1,
        trigger.end - 1,
        gsap.utils.wrap(0, 1, progress) * trigger.end
      );

    // نستخدم iteration.current للوصول إلى قيمة الـ ref
    const wrap = (iterationDelta, scrollTo) => {
      iteration.current += iterationDelta;
      trigger.scroll(scrollTo);
      trigger.update();
    };

    const scrollToOffset = (offset) => {
      let snappedTime = snapTime(offset);
      let progress =
        (snappedTime - seamlessLoop.duration() * iteration.current) /
        seamlessLoop.duration();
      let scroll = progressToScroll(progress);
      if (progress >= 1 || progress < 0) {
        return wrap(Math.floor(progress), scroll);
      }
      trigger.scroll(scroll);
    };

    const trigger = ScrollTrigger.create({
      start: 0,
      onUpdate(self) {
        let scroll = self.scroll();
        if (scroll > self.end - 1) {
          wrap(1, 2);
        } else if (scroll < 1 && self.direction < 0) {
          wrap(-1, self.end - 2);
        } else {
          scrub.vars.offset =
            (iteration.current + self.progress) * seamlessLoop.duration();
          scrub.invalidate().restart();
        }
      },
      end: '+=3000',
      pin: galleryRef.current, // استخدام الـ ref هنا
    });

    // تعريف الدوال لإضافتها وإزالتها لاحقاً
    const onScrollEnd = () => scrollToOffset(scrub.vars.offset);
    const onNextClick = () => scrollToOffset(scrub.vars.offset + spacing);
    const onPrevClick = () => scrollToOffset(scrub.vars.offset - spacing);

    ScrollTrigger.addEventListener('scrollEnd', onScrollEnd);
    nextBtnRef.current.addEventListener('click', onNextClick);
    prevBtnRef.current.addEventListener('click', onPrevClick);

    const dragInstance = Draggable.create(dragProxyRef.current, {
      type: 'x',
      trigger: cardsRef.current, // استخدام الـ ref هنا
      onPress() {
        this.startOffset = scrub.vars.offset;
      },
      onDrag() {
        scrub.vars.offset = this.startOffset + (this.startX - this.x) * 0.001;
        scrub.invalidate().restart();
      },
      onDragEnd() {
        scrollToOffset(scrub.vars.offset);
      },
    })[0]; // .create() تعيد مصفوفة، لذا نأخذ العنصر الأول

    // --- نهاية منطق GSAP ---

    // دالة التنظيف (Cleanup function)
    // هذا مهم جداً في React لمنع تسرب الذاكرة
    return () => {
      trigger.kill();
      scrub.kill();
      dragInstance.kill();
      ScrollTrigger.removeEventListener('scrollEnd', onScrollEnd);
      
      // التأكد من أن الـ ref موجود قبل إزالة الـ event listener
      nextBtnRef.current?.removeEventListener('click', onNextClick);
      prevBtnRef.current?.removeEventListener('click', onPrevClick);
    };
  }, []); // المصفوفة الفارغة [] تعني أن هذا الـ effect سيعمل مرة واحدة فقط (مثل "componentDidMount")

  return (
    // نستخدم "styles.className" لتطبيق CSS Modules
    <div className={styles.gallery} ref={galleryRef}>
      <ul className={styles.cards} ref={cardsRef}>
        {/* نستخدم .map لإنشاء البطاقات من المصفوفة */}
        {cardImages.map((url, index) => (
          <li
            key={index}
            className={styles.card}
            style={{ backgroundImage: `url(${url})` }}
          ></li>
        ))}
      </ul>
      <div className={styles.actions}>
        <button ref={prevBtnRef}>Prev</button>
        <button ref={nextBtnRef}>Next</button>
      </div>
      <div className={styles.dragProxy} ref={dragProxyRef}></div>
    </div>
  );
};

export default Slider;