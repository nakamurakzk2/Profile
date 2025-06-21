'use strict';

    /* ==========================
    ハンバーガーメニュー
    ============================= */
    document.addEventListener("DOMContentLoaded", () => {
      // 要素の取得
      const hamburgerBtn = document.getElementById("js-hamburger"); // ハンバーガーメニューボタン
      const spNav = document.querySelector(".sp__nav"); // SP版ナビゲーション
      const closeBtn = document.querySelector(".closeBtn"); // 閉じるボタン
      const spNavItems = document.querySelectorAll(".spNavList__item02 a"); // つくったもののリンク

      // メニューを開く関数
      const openMenu = () => {
        spNav.style.transform = "translateY(0)"; // メニューを表示
      };

      // メニューを閉じる関数
      const closeMenu = () => {
        spNav.style.transform = "translateY(-100%)"; // メニューを非表示
      };

      // ハンバーガーボタンがクリックされたとき
      hamburgerBtn.addEventListener("click", openMenu);

      // 閉じるボタンがクリックされたとき
      closeBtn.addEventListener("click", (e) => {
        e.preventDefault(); // デフォルトのリンク動作を無効化
        closeMenu();
      });

      // ナビゲーションのリンクがクリックされたとき
      spNavItems.forEach((item) => {
        item.addEventListener("click", closeMenu);
      });
    });

    /*-------------- GSAP ----------------*/
    gsap.registerPlugin(ScrollTrigger);

    gsap.to(".logo", {
      scale: 0.248, // 50% に縮小
      duration: 1,
      ease: "power1.out",
      scrollTrigger: {
        trigger: ".fv", // どこで縮小開始するか
        start: "top center",
        end: "top top",
        scrub: 0.6, // スムーズに縮小
      },
    });

    /*-------------- GSAP ----------------*/
    /**js**/
    const wrapper = document.getElementById('works__allList__list');
    if (wrapper) {
      const image = document.querySelector('.hover-stalker-img');
      
      wrapper.addEventListener('mouseenter', (e) => {
        gsap.to(image, {
          opacity: 1,
          visibility: "visible",
        })
      })

      wrapper.addEventListener('mouseleave', (e) => {
        gsap.to(image, {
          autoAlpha: 0,
        })
      })

      wrapper.addEventListener('mousemove', (e) => {
        const rect = wrapper.getBoundingClientRect(); // 親要素の位置を取得
        let x = e.clientX - rect.left; // 親要素内のX座標
        let y = e.clientY - rect.top;  // 親要素内のY座標

        // hover-stalker-img がはみ出さないように補正
        const maxX = rect.width - image.offsetWidth / 2;
        const maxY = rect.height - image.offsetHeight / 2;
        const minX = image.offsetWidth / 2;
        const minY = image.offsetHeight / 2;

        x = Math.min(Math.max(x, minX), maxX);
        y = Math.min(Math.max(y, minY), maxY);

        gsap.to(image, {
          duration: 0.5,
          x: x,
          y: y,
          ease: "Power4.easeOut",
        });
      });

      const items = document.querySelectorAll('.works__allList__item');
      const imgArr = [
        '../assets/images/hitoshio-small.jpg',
        '../assets/images/sugutabe-small-01.jpg',
        '../assets/images/portfolio-img.jpg',
        '../assets/images/lp-small.jpg',
        '../assets/images/eye01.jpg',
        '../assets/images/suika-mu.jpg',
        '../assets/images/lamp-mu.jpg',
        '../assets/images/eye02.jpg',
      ];
      items.forEach((item, i) => {
        item.addEventListener('mouseenter', (e) => {
          image.style.backgroundImage = `url("${imgArr[i]}")`;
          gsap.set(image, {
            backgroundPosition: "center top",
          });
          gsap.to(image, {
            repeat: -1,
            ease: "liner",
          });
        })
      })
    }