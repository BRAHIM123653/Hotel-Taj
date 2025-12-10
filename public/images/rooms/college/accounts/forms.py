# forms.py

from django import forms
from .models import Teacher
from django.core.exceptions import ValidationError
from django.contrib.auth.hashers import make_password
from accounts import models
from .models import Student
from datetime import timedelta, date
from .models import TeachingAssignment
from django.utils.timezone import now
from django.contrib.auth.models import User
from django.contrib.auth.hashers import make_password
from django.core.exceptions import ValidationError
from .models import Announcement



class LoginForm(forms.Form):
    email = forms.EmailField(label="البريد الإلكتروني")
    password = forms.CharField(widget=forms.PasswordInput(), label="كلمة المرور")

class AdminForm(forms.Form):
    name = forms.CharField(label='الاسم', max_length=100)
    second_name = forms.CharField(label='النسب', max_length=100)
    email = forms.EmailField(label='البريد الإلكتروني')
    phone = forms.CharField(label='رقم الهاتف', max_length=20)
    id_card = forms.CharField(label='رقم البطاقة الوطنية', max_length=20)

    # ✅ تحويلها إلى قائمة اختيارات
    department = forms.ChoiceField(label='القسم / المصلحة', choices=[
        ('الموارد البشرية', 'الموارد البشرية'),
        ('المالية', 'المالية'),
        ('البرمجة', 'البرمجة'),
        ('الصيانة', 'الصيانة'),
    ])

    password = forms.CharField(label='كلمة المرور', widget=forms.PasswordInput)
    gender = forms.ChoiceField(label='الجنس', choices=[('ذكر', 'ذكر'), ('أنثى', 'أنثى')])
    birth_date = forms.DateField(label='تاريخ الميلاد', widget=forms.DateInput(attrs={'type': 'date'}))
    address = forms.CharField(label='العنوان', widget=forms.Textarea)
    hire_date = forms.DateField(label='تاريخ التوظيف', widget=forms.DateInput(attrs={'type': 'date'}))

    # ✅ تحويلها إلى قائمة اختيارات
    role = forms.ChoiceField(label='الدور الوظيفي', choices=[
        ('مدير', 'مدير'), ('محاسب', 'محاسب'), ('كاتب', 'كاتب'), ('مهندس', 'مهندس')
    ])

    profile_image = forms.FileField(label='الصورة الشخصية', required=False)

    # ✅ تحويلها إلى قائمة اختيارات
    nationality = forms.ChoiceField(label='الجنسية', choices=[
        ('مغربي', 'مغربي'), ('جزائري', 'جزائري'), ('تونسـي', 'تونسـي'), ('ليبي', 'ليبي'), ('مصري', 'مصري')
    ])

    marital_status = forms.ChoiceField(label='الحالة الاجتماعية', choices=[
        ('أعزب', 'أعزب'), ('متزوج', 'متزوج'), ('مطلق', 'مطلق'), ('أرمل', 'أرمل')
    ])

    # ✅ تحويلها إلى قائمة اختيارات
    education_level = forms.ChoiceField(label='المستوى التعليمي', choices=[
        ('ثانوي', 'ثانوي'), ('بكالوريوس', 'بكالوريوس'), ('ماجستير', 'ماجستير'), ('دكتوراه', 'دكتوراه')
    ])

    employment_type = forms.ChoiceField(label='نوع التوظيف', choices=[
        ('دائم', 'دائم'), ('مؤقت', 'مؤقت'), ('متعاقد', 'متعاقد')
    ])

    account_status = forms.ChoiceField(label='حالة الحساب', choices=[
        ('نشط', 'نشط'), ('موقوف', 'موقوف'), ('محذوف', 'محذوف')
    ])

    admin_notes = forms.CharField(label='ملاحظات إدارية', widget=forms.Textarea, required=False)
    permissions = forms.CharField(label='الصلاحيات', widget=forms.Textarea, required=False)



# forms.py

class TeacherForm(forms.ModelForm):
    email = forms.EmailField(label="البريد الإلكتروني")
    password = forms.CharField(label="كلمة المرور", widget=forms.PasswordInput, required=False)  # كلمة المرور اختيارية عند التعديل
    dob = forms.DateField(widget=forms.DateInput(attrs={'type': 'date'}))
    hire_date = forms.DateField(widget=forms.DateInput(attrs={'type': 'date'}))

    professor_ID = forms.CharField(
        label='User ID',
        max_length=100,
        required=False,
        widget=forms.TextInput(attrs={'readonly': 'readonly'})
    )

    class Meta:
        model = Teacher
        fields = '__all__'
        exclude = ['last_login', 'user']

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

    def clean_email(self):
        email = self.cleaned_data.get('email')
        qs = User.objects.filter(email=email)
        # تحقق آمن من وجود user لتجنب الخطأ
        if self.instance and hasattr(self.instance, 'user') and self.instance.user:
            qs = qs.exclude(pk=self.instance.user.pk)  # استثناء المستخدم الحالي
        if qs.exists():
            raise ValidationError("⚠️ البريد الإلكتروني مستخدم بالفعل.")
        return email

    def clean_email(self):
        email = self.cleaned_data.get('email')
        qs = User.objects.filter(email=email)
        if self.instance and hasattr(self.instance, 'user') and self.instance.user:
            qs = qs.exclude(pk=self.instance.user.pk)  # استثناء المستخدم الحالي
        if qs.exists():
            raise ValidationError("⚠️ هذا البريد الإلكتروني مستخدم بالفعل.")
        return email

    def save(self, commit=True):
        if self.instance and self.instance.pk:
            # تحديث مستخدم موجود
            user = self.instance.user
            user.email = self.cleaned_data['email']
            user.username = self.cleaned_data['email']  # الحفاظ على البريد كـ username داخليًا
            password = self.cleaned_data.get('password')
            if password:
                user.set_password(password)
            if commit:
                user.save()
        else:
            # إنشاء مستخدم جديد
            user = User.objects.create_user(
                username=self.cleaned_data['email'],  # نستخدم البريد كـ username داخليًا
                email=self.cleaned_data['email'],
                password=self.cleaned_data['password']
            )

        teacher = super().save(commit=False)
        teacher.user = user
        if commit:
            teacher.save()
        return teacher

from django import forms
from .models import TeachingAssignment  # تأكد من استيراد الموديل الصحيح

class TeachingAssignmentForm(forms.ModelForm):
    SEMESTER_CHOICES = [
        ('S1', 'الفصل S1'),
        ('S2', 'الفصل S2'),
        ('S3', 'الفصل S3'),
        ('S4', 'الفصل S4'),
        ('S5', 'الفصل S5'),
        ('S6', 'الفصل S6'),
    ]

    TRACK_CHOICES = [
        ('environment_path', 'مسار البيئة'),
        ('planning_path', 'مسار التهيئة'),
        
    ]

    semester = forms.ChoiceField(choices=SEMESTER_CHOICES)
    track = forms.ChoiceField(choices=TRACK_CHOICES, required=False, label="المسار")
    
    subject = forms.ChoiceField(choices=[])  # سيتم ملؤها ديناميكيًا في __init__
    subject_code = forms.CharField(widget=forms.TextInput(attrs={'readonly': 'readonly'}))

    semester_subjects_map = {
        'S1': [
            ('general_geomorphology', 'جيومورفولوجيا عامة'),
            ('map_analysis', 'قراءة وتحليل الخرائط الطبوغرافية'),
            ('intro_sociology', 'مدخل إلى علم الاجتماع'),
            ('medieval_morocco_history', 'مدخل لدراسة تاريخ المغرب الوسيط'),
            ('population_geography', 'جغرافية السكان والديموغرافيا'),
            ('english_language', 'اللغة الانجليزية'),
            ('french_language', 'اللغة الفرنسية'),
            ('life_skills', 'المهارات الحياتية والذاتية'),
        ],
        'S2': [
            ('climate', 'المناخ'),
            ('modern_sociology', 'الاتجاهات الكلاسيكية الحديثة'),
            ('morocco_geography', 'جغرافية المغرب العامة'),
            ('rural_geography', 'جغرافية الأرياف'),
            ('modern_morocco_history', 'تاريخ المغرب المعاصر'),
            ('digital_skills', 'المهارات الرقمية'),
            ('french_language', 'اللغة الفرنسية'),
            ('english_language', 'اللغة الإنجليزية'),
        ],
        # أكمل بقية الفصول حسب الحاجة
    }

    def __init__(self, *args, **kwargs):
    # نحفظ initial و data
        initial = kwargs.get('initial', {})
        data = kwargs.get('data')

        super().__init__(*args, **kwargs)

        semester_value = None
        if data:
            semester_value = data.get('semester')
        elif initial:
            semester_value = initial.get('semester')

        subject_value = None
        if data:
            subject_value = data.get('subject')

        if semester_value and semester_value in self.semester_subjects_map:
            choices = [('', 'اختر المادة')] + self.semester_subjects_map[semester_value]
            if subject_value and subject_value not in [choice[0] for choice in choices]:
                choices.append((subject_value, subject_value))
        else:
            choices = [('', 'اختر المادة')]
            if subject_value:
                choices.append((subject_value, subject_value))

        self.fields['subject'].choices = choices


    class Meta:
        model = TeachingAssignment
        fields = ['semester', 'track', 'subject', 'subject_code', 'year', 'credits', 'group']



class StudentForm(forms.ModelForm):
    password = forms.CharField(
        label='كلمة المرور',
        widget=forms.PasswordInput,
        required=True
    )

    dob = forms.DateField(
        widget=forms.DateInput(attrs={'type': 'date'}),
        label='تاريخ الميلاد'
    )
    photo = forms.ImageField(required=False, label='صورة الطالب')

    GROUP_CHOICES = [
        ('', 'اختر المجموعة'),
        ('A', 'A'),
        ('B', 'B'),
        ('C', 'C'),
        ('1', '1'),
        ('2', '2'),
        ('3', '3'),
        ('G1', 'G1'),
        ('G2', 'G2'),
    ]

    group = forms.ChoiceField(
        choices=GROUP_CHOICES,
        required=False,
        label='المجموعة / القسم'
    )

    class Meta:
        model = Student
        exclude = ['enrollment_date', 'graduation_date', 'user']
        labels = {
            'name': 'الاسم',
            'second_name': 'النسب',
            'email': 'البريد الإلكتروني',
            'role': 'الدور',
            'password': 'كلمة المرور',
            'code_massar': 'كود مسار',
            'id_card': 'رقم البطاقة',
            'level': 'المستوى',
            'contact': 'الهاتف',
            'address': 'العنوان',
            'city': 'المدينة',
            'semester': 'الفصل',
            'student_number': 'رقم الطالب',
            'gender': 'الجنس',
            'year': 'السنة الجامعية',
            'branch': 'المسار',
            'university': 'الجامعة',
            'specialization': 'الشعبة',
            'status': 'حالة الطالب',
            'nationality': 'الجنسية',
            'birth_place': 'مكان الازدياد',
            'baccalaureate_year': 'سنة البكالوريا',
            'baccalaureate_type': 'نوع البكالوريا',
            'social_status': 'الوضعية الاجتماعية',
            'group': 'المجموعة / القسم',
        }
        widgets = {
            'password': forms.PasswordInput(),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

        self.fields['specialization'].initial = 'الجغرافيا'
        self.fields['email'].help_text = 'سيُضاف @usmba.ac.ma تلقائيًا إن لم يكن موجودًا'
        self.fields['year'].widget = forms.Select(choices=[
            ('1', 'السنة الأولى'),
            ('2', 'السنة الثانية'),
        ])
        self.fields['year'].label = 'السنة الجامعية'

    def clean_email(self):
        email = self.cleaned_data.get('email', '')
        if email and '@' not in email:
            email += '@usmba.ac.ma'
        return email

    def save(self, commit=True):
        instance = super().save(commit=False)

        # تأكد من إضافة @usmba.ac.ma للبريد إذا لم يكن موجود
        if instance.email and '@' not in instance.email:
            instance.email += '@usmba.ac.ma'

        # توليد رقم الطالب إذا لم يكن موجودًا
        if not instance.student_number and instance.semester:
            base_numbers = {
                'S1': 1000, 'S2': 2000, 'S3': 3000,
                'S4': 4000, 'S5': 5000, 'S6': 6000,
            }
            base = base_numbers.get(instance.semester, 9000)
            count = Student.objects.filter(semester=instance.semester).count()
            instance.student_number = str(base + count + 1)

        # ضبط تواريخ التسجيل والتخرج إذا لم تكن موجودة
        if not instance.enrollment_date:
            instance.enrollment_date = date.today()

        if not instance.graduation_date:
            instance.graduation_date = instance.enrollment_date + timedelta(days=365 * 3)

        # تشفير كلمة المرور إن وُجدت في البيانات
        password = self.cleaned_data.get('password')
        if password:
            instance.password = make_password(password)

        if commit:
            instance.save()
        return instance



class UploadFileForm(forms.Form):
    publication_type = forms.CharField(max_length=50)
    semester = forms.CharField(max_length=10)
    filename = forms.CharField(max_length=255)
    file = forms.FileField()




