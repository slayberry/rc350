jQuery(document).ready(function($) {
	$('.header__btn').click(function(){
		$('.header__block').slideToggle(200);
	});

	$('.open-popup').magnificPopup({
		type:'inline',
		fixedContentPos: true,
		tClose: 'Закрыть',
		midClick: true,
		removalDelay: 300,
		mainClass: 'my-mfp-slide-bottom'
	});

	$.validator.addMethod("notDefaultText", function (value, element) {
		if (value == $(element).attr('placeholder')) {
			return false;
		} else {
			return true;
		}
	});

	var valid = {
		rules: {
			name: {
				required: true,
				notDefaultText: true
			},
			email: {
				required: true,
				email: true,
				notDefaultText: true
			}
		},
		errorElement: 'div',
		submitHandler: function(form) {
				$.post(
					"mail.php",
					{
						'Имя': $(form).find('input[name="name"]').val(),
						'Телефон': $(form).find('input[name="phone"]').val()
					}
				);

				$('input[type="text"], textarea').val('');

				$.magnificPopup.open({
					items: {
						src: '#modal-thanks',
						type: 'inline',
					}
				});
		},
		errorPlacement: function(error, element) {
			element.addClass('error');
		},
		success: function(label, element) {}
	};

	$("#modal-subscribe form").validate(valid);
});