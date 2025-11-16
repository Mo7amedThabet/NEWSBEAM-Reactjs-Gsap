import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase'; 
import stylr from './TechCrunch.module.css';
import Slider from '../../Slider';

gsap.registerPlugin(CustomEase);

const slideTitles = [
	"All News", "Designs", "Power ", "Power", "Challenges", "Power of", "Nature"
];
const slideDescriptions = [
	"Of Technology future", "Web Enterprise", "Of Technology", "Of AI", "futuer of technology", "Deep learning", "Rocky Mountains"
];
const imageUrls = [
	"https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
	"https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHRlY2hub2xvZ3l8ZW58MHx8MHx8fDA%3D",
	"https://plus.unsplash.com/premium_photo-1681400054984-c20bf5879c3b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fHRlY2hub2xvZ3l8ZW58MHx8MHx8fDA%3D",
	"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDN8fHRlY2hub2xvZ3l8ZW58MHx8MHx8fDA%3D",
	"https://plus.unsplash.com/premium_photo-1663040543387-cb7c78c4f012?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTl8fHRlY2hub2xvZ3l8ZW58MHx8MHx8fDA%3D",
	"https://plus.unsplash.com/premium_photo-1682124651258-410b25fa9dc0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODd8fHRlY2hub2xvZ3l8ZW58MHx8MHx8fDA%3D",
	
	];
const totalSlides = imageUrls.length;

export default function TechCrunch() {

	const currentSlideRef = useRef(1);
	const isAnimatingRef = useRef(false);
	const scrollAllowedRef = useRef(true);
	const lastScrollTimeRef = useRef(0);

	const sliderRef = useRef(null);
	const mainImageContainerRef = useRef(null);
	const titleContainerRef = useRef(null);
	const descContainerRef = useRef(null);
	const counterContainerRef = useRef(null);

	useEffect(() => {
		const slider = sliderRef.current;
		const mainImageContainer = mainImageContainerRef.current;
		const titleContainer = titleContainerRef.current;
		const descContainer = descContainerRef.current;
		const counterContainer = counterContainerRef.current;

		
		function createSlide(slideNumber, direction) {
			const slide = document.createElement("div");
			slide.className = stylr.slide; 

			const slideBgImg = document.createElement("div");
			slideBgImg.className = stylr.slideBgImg; 

			const img = document.createElement("img");
			img.src = imageUrls[slideNumber - 1];
			img.alt = slideDescriptions[slideNumber - 1]; 
			slideBgImg.appendChild(img);
			slide.appendChild(slideBgImg);

			if (direction === "down") {
				slideBgImg.style.clipPath = "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)";
			} else {
				slideBgImg.style.clipPath = "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)";
			}
			return slide;
		}

		function createMainImageWrapper(slideNumber, direction) {
			const wrapper = document.createElement("div");
			
			wrapper.className = stylr.slideMainImgWrapper; 
			const img = document.createElement("img");
			img.src = imageUrls[slideNumber - 1];
			img.alt = slideDescriptions[slideNumber - 1]; 
			wrapper.appendChild(img);

			if (direction === "down") {
				wrapper.style.clipPath = "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)";
			} else {
				wrapper.style.clipPath = "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)";
			}
			return wrapper;
		}

		function createTextElements(slideNumber, direction) {
			const newTitle = document.createElement("h1");
			newTitle.textContent = slideTitles[slideNumber - 1];
			gsap.set(newTitle, { y: direction === "down" ? 50 : -50 });

			const newDesc = document.createElement("p");
			newDesc.textContent = slideDescriptions[slideNumber - 1];
			gsap.set(newDesc, { y: direction === "down" ? 20 : -20 });

			const newCounter = document.createElement("p");
			newCounter.textContent = slideNumber;
			gsap.set(newCounter, { y: direction === "down" ? 18 : -18 });

			return { newTitle, newDesc, newCounter };
		}

		function animateSlide(direction) {
			if (isAnimatingRef.current || !scrollAllowedRef.current) return;
			isAnimatingRef.current = true;
			scrollAllowedRef.current = false;

			
			const currentSlideElement = slider.querySelector(`.${stylr.slide}`); 
			const currentMainWrapper = mainImageContainer.querySelector(`.${stylr.slideMainImgWrapper}`);
			
			const currentTitle = titleContainer.querySelector("h1");
			const currentDesc = descContainer.querySelector("p");
			const currentCounter = counterContainer.querySelector("p");

			if (direction === "down") {
				currentSlideRef.current = currentSlideRef.current === totalSlides ? 1 : currentSlideRef.current + 1;
			} else {
				currentSlideRef.current = currentSlideRef.current === 1 ? totalSlides : currentSlideRef.current - 1;
			}
			const newSlideIndex = currentSlideRef.current;
			
			const newSlide = createSlide(newSlideIndex, direction);
			const newMainWrapper = createMainImageWrapper(newSlideIndex, direction);
			const { newTitle, newDesc, newCounter } = createTextElements(newSlideIndex, direction);

			slider.appendChild(newSlide);
			mainImageContainer.appendChild(newMainWrapper);
			titleContainer.appendChild(newTitle);
			descContainer.appendChild(newDesc);
			counterContainer.appendChild(newCounter);

			gsap.set(newMainWrapper.querySelector("img"), { y: direction === "down" ? "-50%" : "50%" });

			const tl = gsap.timeline({
				onComplete: () => {
					[currentSlideElement, currentMainWrapper, currentTitle, currentDesc, currentCounter]
						.forEach((el) => el?.remove());
					isAnimatingRef.current = false;
					setTimeout(() => {
						scrollAllowedRef.current = true;
						lastScrollTimeRef.current = Date.now();
					}, 100);
				}
			});

			tl
				
				.to(newSlide.querySelector(`.${stylr.slideBgImg}`), {
					clipPath: direction === "down" ? "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)" : "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
					duration: 1.25,
					ease: CustomEase.create("", ".87, 0, .13, 1")
				}, 0)
				.to(currentSlideElement.querySelector("img"), {
					scale: 1.5,
					duration: 1.25,
					ease: CustomEase.create("", ".87, 0, .13, 1")
				}, 0)
				.to(newMainWrapper, {
					clipPath: direction === "down" ? "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" : "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)",
					duration: 1.25,
					ease: CustomEase.create("", ".87, 0, .13, 1")
				}, 0)
				.to(currentMainWrapper.querySelector("img"), { y: direction === "down" ? "50%" : "-50%", duration: 1.25, ease: CustomEase.create("", ".87, 0, .13, 1") }, 0)
				.to(newMainWrapper.querySelector("img"), { y: 0, duration: 1.25, ease: CustomEase.create("", ".87, 0, .13, 1") }, 0)
				.to(currentTitle, { y: direction === "down" ? -50 : 50, duration: 1.25, ease: CustomEase.create("", ".87, 0, .13, 1") }, 0)
				.to(newTitle, { y: 0, duration: 1.25, ease: CustomEase.create("", ".87, 0, .13, 1") }, 0)
				.to(currentDesc, { y: direction === "down" ? -20 : 20, duration: 1.25, ease: CustomEase.create("", ".87, 0, .13, 1") }, 0)
				.to(newDesc, { y: 0, duration: 1.25, ease: CustomEase.create("", ".87, 0, .13, 1") }, 0)
				.to(currentCounter, { y: direction === "down" ? -18 : 18, duration: 1.25, ease: CustomEase.create("", ".87, 0, .13, 1") }, 0)
				.to(newCounter, { y: 0, duration: 1.25, ease: CustomEase.create("", ".87, 0, .13, 1") }, 0);
		}

		function handleScroll(direction) {
			const now = Date.now();
			if (isAnimatingRef.current || !scrollAllowedRef.current) return;
			if (now - lastScrollTimeRef.current < 1000) return; 
			lastScrollTimeRef.current = now;
			animateSlide(direction);
		}

		const handleWheel = (e) => {
			e.preventDefault();
			const direction = e.deltaY > 0 ? "down" : "up";
			handleScroll(direction);
		};
		
		
		let touchStartY = 0;
		let isTouchActive = false;
		const handleTouchStart = (e) => { touchStartY = e.touches[0].clientY; isTouchActive = true; };
		const handleTouchMove = (e) => {
			e.preventDefault();
			if (!isTouchActive || isAnimatingRef.current || !scrollAllowedRef.current) return;
			const touchCurrentY = e.touches[0].clientY;
			const difference = touchStartY - touchCurrentY;
			if (Math.abs(difference) > 10) { 
				isTouchActive = false;
				const direction = difference > 0 ? "down" : "up";
				handleScroll(direction);
			}
		};
		const handleTouchEnd = () => { isTouchActive = false; };
		window.addEventListener("wheel", handleWheel, { passive: false });
		window.addEventListener("touchstart", handleTouchStart, { passive: false });
		window.addEventListener("touchmove", handleTouchMove, { passive: false });
		window.addEventListener("touchend", handleTouchEnd);

		return () => {
			window.removeEventListener("wheel", handleWheel);
			window.removeEventListener("touchstart", handleTouchStart);
			window.removeEventListener("touchmove", handleTouchMove);
			window.removeEventListener("touchend", handleTouchEnd);
			gsap.killTweensOf(window); 
		};
	}, []); 

	return <>
	<div className={stylr.all}>
		<div className={stylr.motion}> 
			<p>Mohamed Thabet</p>
			
			<div className={stylr.sliderCounter}> 
				<div className={stylr.count} ref={counterContainerRef}>
					<p>1</p>
				</div>
				<p>/</p>
				<p>{totalSlides}</p> 
			</div>
		</div>

		<div className={stylr.slider} ref={sliderRef}>
			<div className={stylr.slide}> 
				<div className={stylr.slideBgImg}>
					<img src={imageUrls[0]} alt={slideDescriptions[0]} />
				</div>
			</div>

			<div className={stylr.slideMainImg} ref={mainImageContainerRef}>
				
				<div className={stylr.slideMainImgWrapper}>
					<img src={imageUrls[0]} alt={slideDescriptions[0]} />
				</div>
			</div>

			<div className={stylr.slideCopy}>
				<div className={stylr.slideTitle} ref={titleContainerRef}>
					<h1>{slideTitles[0]}</h1>
				</div>
				<div className={stylr.slideDesc} ref={descContainerRef}>
					<p>{slideDescriptions[0]}</p>
				</div>
			</div>
		</div>

		</div>

        



        
	</>
}