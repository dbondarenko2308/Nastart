$(document).ready(function() {
	$('[data-stat-tab]').on('click', function() {
		if (!$(this).hasClass('active')) {
			var index = $(this).index()
			$(this).addClass('active').siblings().removeClass('active')
			$('[data-stat-item]').removeClass('active').eq(index).addClass('active')
		}
		return false
	})

	$('.nwc-stat__sidebar--top').on('click', function() {
		$(this).toggleClass('active')
		$('.nwc-stat__sidebar--info').toggleClass('active')
	})

		$('.nwc-stat__sidebar--info h5').on('click', function() {
		$(this).parent().removeClass('active')
		$('.nwc-stat__sidebar--top').removeClass('active')
	})

	var slider = new Swiper('.nwc-stat__slider', {
		slidesPerView: 1,

		spaceBetween: 20,
		loop: true,

		pagination: {
			clickable: true,
			el: '.swiper-pagination'
		},

		navigation: {
			prevEl: '.nwc-stat__slider--prev',
			nextEl: '.nwc-stat__slider--next'
		},

		breakpoints: {
			991: {
				slidesPerView: 3
			}
		}
	})

	$('.nwc-stat__faq--head').on('click', function() {
		let $this = $(this)
		let isActive = $this.hasClass('active')

		$('.nwc-stat__faq--head').removeClass('active')
		$('.nwc-stat__faq--body').removeClass('active')

		if (!isActive) {
			$this.addClass('active')
			$this.next('.nwc-stat__faq--body').addClass('active')
		}
	})

	var slider = new Swiper('.nwc-other__slider', {
		slidesPerView: 1,

		spaceBetween: 20,
		loop: true,

		pagination: {
			clickable: true,
			el: '.swiper-pagination'
		},

		navigation: {
			prevEl: '.nwc-other__prev',
			nextEl: '.nwc-other__next'
		},

		breakpoints: {
			991: {
				slidesPerView: 3
			}
		}
	})

	$(function () {
		const $titles = $('[data-scroll-title]')
		const $sides = $('[data-scroll-side]')
		const offset = 200 

		function onScroll() {
			const scrollTop = $(window).scrollTop() + offset
			let currentIndex = -1

			$titles.each(function (index) {
				const top = $(this).offset().top
				const nextTop = $titles.eq(index + 1).offset()?.top || Number.MAX_VALUE

		
				if (scrollTop >= top && scrollTop < nextTop) {
					currentIndex = index
					return false
				}
			})

			if (currentIndex !== -1) {
				$sides.removeClass('active').eq(currentIndex).addClass('active')
			} else if (scrollTop < $titles.first().offset().top) {
		
				$sides.removeClass('active').first().addClass('active')
			}
		}

		$(window).on('scroll', onScroll)
		onScroll()

		$sides.on('click', function () {
			const index = $(this).index('[data-scroll-side]')
			const $target = $titles.eq(index)
			if ($target.length) {
				$('html, body').animate(
					{ scrollTop: $target.offset().top - (offset - 20) },
					500
				)
			}
		})
	})
})
