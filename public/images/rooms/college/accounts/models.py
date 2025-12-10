# accounts/models.py


from django.db import models
from django.contrib.auth.models import User




class Admin(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='admin_profile')
    name = models.CharField(max_length=100)
    second_name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20)
    id_card = models.CharField(max_length=20)
    department = models.CharField(max_length=100)
    gender = models.CharField(max_length=10, choices=[('ذكر', 'ذكر'), ('أنثى', 'أنثى')])
    birth_date = models.DateField()
    address = models.TextField()
    hire_date = models.DateField()
    role = models.CharField(max_length=100)
    profile_image = models.ImageField(upload_to='admin_profiles/', blank=True, null=True)
    nationality = models.CharField(max_length=50)
    marital_status = models.CharField(max_length=20, choices=[
        ('أعزب', 'أعزب'), ('متزوج', 'متزوج'), ('مطلق', 'مطلق'), ('أرمل', 'أرمل')
    ])
    education_level = models.CharField(max_length=100)
    employment_type = models.CharField(max_length=20, choices=[
        ('دائم', 'دائم'), ('مؤقت', 'مؤقت'), ('متعاقد', 'متعاقد')
    ])
    last_login = models.DateTimeField(blank=True, null=True)
    account_status = models.CharField(max_length=20, choices=[
        ('نشط', 'نشط'), ('موقوف', 'موقوف'), ('محذوف', 'محذوف')
    ])
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    admin_notes = models.TextField(blank=True, null=True)
    permissions = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"{self.name} {self.second_name} - {self.email}"



# models.py


class Teacher(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='teacher_profile')
    GENDER_CHOICES = [('M', 'ذكر'), ('F', 'أنثى')]
    MARITAL_STATUS_CHOICES = [('single', 'أعزب'), ('married', 'متزوج'), ('other', 'أخرى')]
    EMPLOYMENT_TYPE_CHOICES = [('permanent', 'دائم'), ('temporary', 'مؤقت'), ('contract', 'متعاقد')]
    TEACHING_MODE_CHOICES = [('in_person', 'حضوري'), ('remote', 'عن بعد'), ('hybrid', 'مختلط')]
    ACCOUNT_STATUS_CHOICES = [('active', 'نشط'), ('suspended', 'موقوف')]
    NOTES_CHOICES = [('', '---'), ('ممتاز', 'ممتاز'), ('يحتاج تطوير', 'يحتاج تطوير'), ('متعاون', 'متعاون')]
    SUPERVISOR_FOR_CHOICES = [('', '---'), ('مشاريع التخرج', 'مشاريع التخرج'), ('الطلبة الجدد', 'الطلبة الجدد')]
    RESEARCH_AREA_CHOICES = [('', '---'), ('ذكاء اصطناعي', 'ذكاء اصطناعي'), ('طاقة متجددة', 'طاقة متجددة'), ('فيزياء الجسيمات', 'فيزياء الجسيمات')]
    SOCIAL_LINKS_CHOICES = [
        ('', '---'),
        ('https://www.researchgate.net/', 'ResearchGate'),
        ('https://orcid.org/', 'ORCID')
    ]

    ROLE_CHOICES = [
        ('professor', 'أستاذ'),
        ('assistant_professor', 'أستاذ مساعد'),
        ('doctor', 'دكتور'),
        ('lecturer', 'محاضر'),
    ]
    LEVEL_CHOICES = [
        ('common_core', 'الجدع المشترك'),
        ('first_year', 'سنة أولى'),
        ('second_year', 'سنة ثانية'),
        ('master', 'ماستر'),
    ]
    BRANCH_CHOICES = [
        ('environment_path', 'مسار البيئة'),
        ('planning_path', 'مسار التهيئة'),
    ]
    SPECIALIZATION_CHOICES = [
        ('geography', 'الجغرافيا'),
    ]
    UNIVERSITY_CHOICES = [
        ('mohammed_v_university', 'جامعة محمد الخامس'),
        ('sidi_mohammed_ben_abdellah_university', 'جامعة سيدي محمد بن عبد الله'),
        ('hassan_ii_university', 'جامعة الحسن الثاني'),
    ]
    NATIONALITY_CHOICES = [
        ('moroccan', 'مغربي'),
        ('algerian', 'جزائري'),
        ('tunisian', 'تونسي'),
        ('libyan', 'ليبي'),
        ('egyptian', 'مصري'),
    ]
    DEGREE_CHOICES = [
        ('phd', 'دكتور'),
        ('associate_professor', 'أستاذ محاضر'),
        ('assistant_professor', 'أستاذ مساعد'),
    ]
    TEACHING_LANGUAGE_CHOICES = [
        ('arabic', 'العربية'),
        ('french', 'الفرنسية'),
        ('english', 'الإنجليزية'),
    ]

    # بيانات أساسية
    name = models.CharField(max_length=50)
    second_name = models.CharField(max_length=50)
    email = models.EmailField(unique=True)
    role = models.CharField(max_length=100, choices=ROLE_CHOICES)
    id_card = models.CharField(max_length=20, unique=True)
    employee_number = models.CharField(max_length=20)
    level = models.CharField(max_length=50, choices=LEVEL_CHOICES)
    contact = models.CharField(max_length=50)
    dob = models.DateField(verbose_name='تاريخ الميلاد')
    address = models.CharField(max_length=255)
    ville = models.CharField(max_length=100)
    branch = models.CharField(max_length=100, choices=BRANCH_CHOICES)
    specialization = models.CharField(max_length=100, choices=SPECIALIZATION_CHOICES)
    university = models.CharField(max_length=150, choices=UNIVERSITY_CHOICES)
    professor_ID = models.CharField(max_length=100, unique=True, blank=True, null=True)

    # بيانات إضافية
    photo = models.ImageField(upload_to='teachers_photos/', blank=True, null=True)
    gender = models.CharField(max_length=1, choices=GENDER_CHOICES)
    nationality = models.CharField(max_length=50, choices=NATIONALITY_CHOICES)
    marital_status = models.CharField(max_length=20, choices=MARITAL_STATUS_CHOICES)
    degree = models.CharField(max_length=100, choices=DEGREE_CHOICES)
    hire_date = models.DateField()
    employment_type = models.CharField(max_length=20, choices=EMPLOYMENT_TYPE_CHOICES)
    teaching_mode = models.CharField(max_length=20, choices=TEACHING_MODE_CHOICES)
    teaching_language = models.CharField(max_length=50, choices=TEACHING_LANGUAGE_CHOICES)
    last_login = models.DateTimeField(null=True, blank=True)
    account_status = models.CharField(max_length=20, choices=ACCOUNT_STATUS_CHOICES)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    notes = models.CharField(max_length=100, choices=NOTES_CHOICES, blank=True, null=True)
    supervisor_for = models.CharField(max_length=100, choices=SUPERVISOR_FOR_CHOICES, blank=True, null=True)
    research_area = models.CharField(max_length=100, choices=RESEARCH_AREA_CHOICES, blank=True, null=True)
    social_links = models.CharField(max_length=200, choices=SOCIAL_LINKS_CHOICES, blank=True, null=True)

    def __str__(self):
        return f"{self.name} {self.second_name}"



class TeachingAssignment(models.Model):
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE)
    semester = models.CharField(max_length=50)
    subject = models.CharField(max_length=100)
    subject_code = models.CharField(max_length=50)
    year = models.CharField(max_length=10)
    credits = models.PositiveIntegerField(default=0, verbose_name="عدد الساعات المعتمدة")
    group = models.CharField(max_length=100, blank=True, verbose_name="المجموعة/القسم")
    
    # ✅ الحقل الجديد
    track = models.CharField(max_length=100, blank=True, verbose_name="المسار")

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ('teacher', 'semester', 'subject_code', 'year')

    def __str__(self):
        return f"{self.teacher} - {self.subject} ({self.semester})"





class Student(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='student_profile')
   
    GENDER_CHOICES = [('M', 'ذكر'), ('F', 'أنثى')]
    STATUS_CHOICES = [
        ('active', 'نشط'),
        ('dropped', 'منقطع'),
        ('graduated', 'خريج'),
        ('excluded', 'مفصول'),
    ]
    SOCIAL_STATUS_CHOICES = [
        ('grant', 'منحة'),
        ('orphan', 'يتيم'),
        ('disabled', 'معاق'),
        ('other', 'أخرى'),
    ]
    BACCALAUREATE_TYPE_CHOICES = [
        ('scientific', 'علمية'),
        ('literary', 'أدبية'),
        ('technical', 'تقنية'),
        ('other', 'أخرى'),
    ]
    SEMESTER_CHOICES = [('S1', 'الفصل 1'), ('S2', 'الفصل 2'), ('S3', 'الفصل 3'),
                        ('S4', 'الفصل 4'), ('S5', 'الفصل 5'), ('S6', 'الفصل 6')]
    BRANCH_CHOICES = [('environment_path', 'مسار البيئة'), ('planning_path', 'مسار التهيئة')]
    UNIVERSITY_CHOICES = [
        ('mohammed_v_university', 'جامعة محمد الخامس'),
        ('sidi_mohammed_ben_abdellah_university', 'جامعة سيدي محمد بن عبد الله'),
        ('hassan_ii_university', 'جامعة الحسن الثاني'),
    ]
    NATIONALITY_CHOICES = [
        ('moroccan', 'مغربي'),
        ('algerian', 'جزائري'),
        ('tunisian', 'تونسي'),
        ('libyan', 'ليبي'),
        ('egyptian', 'مصري'),
    ]

    LEVEL_CHOICES = [
        ('bachelor', 'الإجازة'),
        ('master', 'الماستر'),
        ('phd', 'الدكتوراه'),
    ]
    SPECIALIZATION_CHOICES = [
        ('geography', 'الجغرافيا'),
        ('history', 'التاريخ'),
        ('philosophy', 'الفلسفة'),
        # أضف المزيد حسب الحاجة
    ]

    # الحقول الأساسية
    name = models.CharField(max_length=50)
    second_name = models.CharField(max_length=50)
    email = models.EmailField(unique=True)
    role = models.CharField(max_length=50, default='student')
    code_massar = models.CharField(max_length=50, unique=True)
    id_card = models.CharField(max_length=20, unique=True)
    level = models.CharField(max_length=50, choices=LEVEL_CHOICES)
    contact = models.CharField(max_length=50)
    dob = models.DateField(verbose_name='تاريخ الميلاد')
    address = models.CharField(max_length=255)
    city = models.CharField(max_length=100)
    semester = models.CharField(max_length=10, choices=SEMESTER_CHOICES)
    student_number = models.CharField(max_length=50, unique=True)
    gender = models.CharField(max_length=1, choices=GENDER_CHOICES)
    year = models.CharField(max_length=10)
    branch = models.CharField(max_length=100, choices=BRANCH_CHOICES)
    group = models.CharField(max_length=100, blank=True, null=True, verbose_name="المجموعة/القسم")
    university = models.CharField(max_length=150, choices=UNIVERSITY_CHOICES)
    specialization = models.CharField(
        max_length=100,
        choices=SPECIALIZATION_CHOICES,
        default='geography'
    )

    # الحقول الجديدة المطلوبة
    photo = models.ImageField(upload_to='students_photos/', blank=True, null=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES)
    enrollment_date = models.DateField()
    graduation_date = models.DateField(blank=True, null=True)
    nationality = models.CharField(max_length=50, choices=NATIONALITY_CHOICES)
    birth_place = models.CharField(max_length=100)
    baccalaureate_year = models.PositiveIntegerField()
    baccalaureate_type = models.CharField(max_length=20, choices=BACCALAUREATE_TYPE_CHOICES)
    social_status = models.CharField(max_length=20, choices=SOCIAL_STATUS_CHOICES, blank=True, null=True)

    def __str__(self):
        return f"{self.name} {self.second_name} - {self.student_number}"
    




class Grade(models.Model):
    student_number = models.CharField(max_length=20, blank=True, null=True)
    points = models.CharField(max_length=10, blank=True, null=True)
    subject_id = models.CharField(max_length=100, null=True, blank=True)
    grade = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)  # دورة عادية
    grade_type = models.CharField(
        max_length=50,
        choices=[('V', 'Validé'), ('N.V', 'Non Validé'), ('absent', 'Absent')],
        blank=True
    )
    semester = models.CharField(max_length=20, null=True, blank=True)
    resit_grade = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)  # دورة استدراكية
    final_grade = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    academic_year = models.CharField(max_length=10, null=True, blank=True)
    
    teacher = models.ForeignKey('accounts.Teacher', null=True, blank=True, on_delete=models.SET_NULL, related_name='grades')
    

    # إضافة الحقول الجديدة:
    comments_regular = models.TextField(blank=True, null=True, help_text="ملاحظات الدورة العادية")
    comments_resit = models.TextField(blank=True, null=True, help_text="ملاحظات الدورة الاستدراكية")

    has_resit = models.BooleanField(default=False, help_text="هل يوجد دورة استدراكية؟")
    has_regular = models.BooleanField(default=False, help_text="هل يوجد دورة عادية؟")

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    validation_date = models.DateField(null=True, blank=True)
    exam_code = models.CharField(max_length=20, blank=True, null=True)
    professor_ID = models.CharField(max_length=100, blank=True, null=True)

    class Meta:
        unique_together = ('student_number', 'subject_id', 'semester')  

    def __str__(self):
        return f"{self.student_number} - {self.subject_id} - {self.grade or 'N/A'}"



class Announcement(models.Model):
    TYPE_CHOICES = [
        ('urgent', 'إشعار عاجل'),
        ('important', 'إعلان هام'),
        ('lecture', 'محاضرة'),
        ('other', 'إعلان عام'),
    ]
    AUDIENCE_CHOICES = [
        ('students', 'طلاب'),
        ('admins', 'إداريون'),
        ('all', 'الجميع'),
    ]

    SEMESTER_CHOICES = [
        ('S1', 'الفصل الأول'),
        ('S2', 'الفصل الثاني'),
        ('S3', 'الفصل الثالث'),
        ('S4', 'الفصل الرابع'),
    ]

    DEPARTMENT_CHOICES = [
        ('GEO101', 'جيومورفولوجيا عامة'),
        ('RAT102', 'قراءة وتحليل الخرائط الطبوغرافية'),
        ('ISO103', 'مدخل إلى علم الاجتماع'),
        ('MMH104', 'مدخل لدراسة تاريخ المغرب الوسيط'),
    ]



    type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    audience = models.CharField(max_length=20, choices=AUDIENCE_CHOICES)
    semester = models.CharField(max_length=20, choices=SEMESTER_CHOICES)
    department = models.CharField(max_length=20, choices=DEPARTMENT_CHOICES)
    title = models.CharField(max_length=255, verbose_name="عنوان الإعلان")
    content = models.TextField()
    attachment = models.CharField(max_length=255, null=True, blank=True, verbose_name="رابط أو اسم الملف")

    publish_date = models.DateTimeField(auto_now_add=True)
    scheduled_publish = models.DateTimeField(null=True, blank=True)

    is_published = models.BooleanField(default=False)
    views_count = models.IntegerField(default=0)
    pinned = models.BooleanField(default=False)
    priority_level = models.IntegerField(default=0)
    visible_until = models.DateTimeField(null=True, blank=True)
    notified = models.BooleanField(default=False)

    tags = models.CharField(max_length=255, null=True, blank=True)
    year = models.CharField(max_length=10, null=True, blank=True)
    

    teacher_name = models.CharField(max_length=255, null=True, blank=True)
    professor_ID = models.IntegerField(null=True, blank=True)

    is_active = models.BooleanField(default=True)
    last_modified = models.DateTimeField(auto_now=True)
    important_note = models.TextField(null=True, blank=True)
    

    created_by_admin = models.ForeignKey(
        Admin, on_delete=models.SET_NULL, null=True, blank=True, related_name='admin_announcements'
    )
    created_by_teacher = models.ForeignKey(
        Teacher, on_delete=models.SET_NULL, null=True, blank=True, related_name='teacher_announcements'
    )

    # ✅ الأعمدة الجديدة:
    subject = models.CharField(max_length=100, null=True, blank=True)
    level = models.CharField(max_length=50, null=True, blank=True)
    show_in_slider = models.BooleanField(default=False)
    thumbnail = models.ImageField(upload_to="announcements/thumbnails/", null=True, blank=True)


    def is_liked_by(self, user):
        if not user.is_authenticated:
            return False
        return self.likes.filter(user=user).exists()


    def __str__(self):
        return f"{self.title} - {self.get_type_display()} - {self.get_audience_display()}"

    def get_creator(self):
        return self.created_by_admin or self.created_by_teacher


class AnnouncementFile(models.Model):
    announcement = models.ForeignKey(Announcement, on_delete=models.CASCADE, related_name="files")
    file = models.FileField(upload_to="announcements/")

    uploaded_by_teacher = models.ForeignKey(
        Teacher, on_delete=models.SET_NULL, null=True, blank=True, related_name='uploaded_files'
    )
    uploaded_by_admin = models.ForeignKey(
        Admin, on_delete=models.SET_NULL, null=True, blank=True, related_name='uploaded_files'
    )
    upload_date = models.DateTimeField(auto_now_add=True)
    is_active = models.BooleanField(default=True)

    # ✅ حقل جديد لوصف الملف
    file_description = models.CharField(max_length=255, null=True, blank=True)

    def __str__(self):
        return self.file.name




# models.py
class Comment(models.Model):
    announcement = models.ForeignKey(Announcement, related_name='comments', on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

class Like(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    announcement = models.ForeignKey(Announcement, on_delete=models.CASCADE, related_name='likes')
    emoji = models.CharField(max_length=10, default='👍', db_collation='utf8mb4_unicode_ci')


    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('announcement', 'user', 'emoji')  # لمنع تكرار نفس الإيموجي من نفس المستخدم

    def __str__(self):
        return f"{self.user.username} reacted with {self.emoji} to {self.announcement.title}"
