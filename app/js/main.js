$(document).ready(function() {
	$('[data-stat-tab]').on('click', function() {
		if (!$(this).hasClass('active')) {
			var index = $(this).index()
			$(this).addClass('active').siblings().removeClass('active')
			$('[data-stat-item]').removeClass('active').eq(index).addClass('active')
		}
		return false
	})

	var slider = new Swiper('.nwc-stat__slider', {
		slidesPerView: 3,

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

	$(function() {
		const $titles = $('[data-scroll-title]')
		const $sides = $('[data-scroll-side]')
		const offset = 150

		$(window).on('scroll', function() {
			const scrollTop = $(this).scrollTop()
			let currentIndex = 0

			$titles.each(function(index) {
				const top = $(this).offset().top - offset
				const bottom = top + $(this).outerHeight()

				if (scrollTop >= top && scrollTop < bottom) {
					currentIndex = index
					return false
				}
			})

			if (currentIndex >= $sides.length) {
				currentIndex = $sides.length - 1
			}

			$sides.removeClass('active')
			$sides.eq(currentIndex).addClass('active')
		})

		$sides.on('click', function() {
			const index = $(this).index('[data-scroll-side]')
			const target = $titles.eq(index)
			if (target.length) {
				$('html, body').animate(
					{
						scrollTop: target.offset().top - 100
					},
					500
				)
			}
		})
	})
})
