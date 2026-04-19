$(document).ready(function() {
    // إظهار وإخفاء تفاصيل الوجبة 
    $('.show-details').click(function() {
        $(this).closest('tr').next('.details').toggle();
    });

    // إظهار النموذج عند الضغط على متابعة 
    $('#btn-continue').click(function() {
        if ($('.select-meal:checked').length > 0) {
            $('#order-form').show();
        } else {
            alert('يرجى اختيار وجبة واحدة على الأقل');
        }
    });

    // التحقق من صحة النموذج عند الإرسال 
    $('#order-form').submit(function(e) {
        e.preventDefault();
        
        let fullName = $('#full-name').val();
        let nationalId = $('#national-id').val();
        let birthDate = $('#birth-date').val();
        let mobile = $('#mobile-phone').val();
        
        // التحقق من الاسم (أحرف عربية فقط) 
        let nameRegex = /^[\u0621-\u064A\s]+$/;
        // التحقق من الرقم الوطني (11 خانة تبدأ بـ 01-14) 
        let idRegex = /^(0[1-9]|1[0-4])\d{9}$/;
        // التحقق من التاريخ dd-mm-yyyy 
        let dateRegex = /^(0[1-9]|[12][0-9]|3[01])-(0[1-9]|1[0-2])-\d{4}$/;
        // التحقق من شبكات سيريتل و MTN 
        let mobileRegex = /^09(3|4|5|6|8|9)\d{7}$/;

        if (!nameRegex.test(fullName)) { alert("الاسم يجب أن يكون بالعربية فقط"); return; }
        if (!idRegex.test(nationalId)) { alert("الرقم الوطني غير صحيح (11 خانة)"); return; }
        if (birthDate && !dateRegex.test(birthDate)) { alert("تنسيق التاريخ غير صحيح dd-mm-yyyy"); return; }
        if (mobile && !mobileRegex.test(mobile)) { alert("رقم الموبايل غير صحيح"); return; }

        // حساب المجموع بعد حسم 5% ضريبة 
        let total = 0;
        $('.select-meal:checked').each(function() {
            total += parseInt($(this).closest('tr').find('.price').text());
        });
        let finalTotal = total - (total * 0.05);

        alert("تم الطلب بنجاح!\nالمجموع بعد حسم 5% ضريبة: " + finalTotal + " ل.س"); [cite, 25]
    });
});