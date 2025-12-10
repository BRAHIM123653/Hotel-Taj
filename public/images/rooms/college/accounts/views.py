from django.shortcuts import render, redirect
from django.conf import settings
from .forms import LoginForm
from .forms import AdminForm
from django.contrib.auth.hashers import make_password, check_password
from .models import Admin
from django.utils import timezone
from django.shortcuts import get_object_or_404
from django.shortcuts import render, redirect, get_object_or_404
from django.contrib import messages
from .forms import TeacherForm
from .models import Teacher
from .forms import StudentForm
from django.http import JsonResponse
from .models import Student
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.contrib.auth import authenticate, login
from django.utils.timezone import now
import json
import os
from django.http import JsonResponse
from collections import defaultdict
from django.utils import timezone
from django.contrib.auth.hashers import check_password, make_password
from .models import Grade
from django.db.models import Q
from .models import Teacher, TeachingAssignment
from .forms import TeacherForm, TeachingAssignmentForm
from django.views.decorators.http import require_GET
from django.core.serializers.json import DjangoJSONEncoder
from django.http import JsonResponse
from django.http import JsonResponse
from accounts.models import Grade, Student
from .models import Grade
from django.utils import timezone
from django.db.models import Count, Q, Avg, Max, Min
from django.contrib.auth.decorators import login_required
from datetime import datetime
from django.conf import settings
from .forms import UploadFileForm
from django.http import JsonResponse
from django.templatetags.static import static
from .models import Announcement, AnnouncementFile
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from django.utils.timezone import localtime
from .models import Like, Announcement
from django.http import JsonResponse
from django.views.decorators.http import require_POST
from .models import Like



# متغير عام لتسجيل إذا تم استخدام الإداري من .env
admin_used = False

def homepage(request):
    return render(request, 'accounts/index.html')  # ✅ الصفحة الرئيسية



def login_view(request):
    error = ''
    if request.method == 'POST':
        form = LoginForm(request.POST)
        if form.is_valid():
            email = form.cleaned_data['email']
            password = form.cleaned_data['password']

            try:
                user = User.objects.get(email=email)
            except User.DoesNotExist:
                error = '❌ البريد الإلكتروني غير موجود.'
            else:
                user_auth = authenticate(request, username=user.username, password=password)
                if user_auth is not None:
                    login(request, user_auth)

                    # تحقق في جداول الحسابات حسب البريد وليس حسب user
                    try:
                        student = Student.objects.get(email=email)
                        request.session['student_id'] = student.id
                        return redirect('student_dashboard')
                    except Student.DoesNotExist:
                        pass

                    try:
                        teacher = Teacher.objects.get(email=email)
                        request.session['teacher_id'] = teacher.id  # حفظ teacher_id هنا!
                        return redirect('teacher_dashboard')
                    except Teacher.DoesNotExist:
                        pass

                    try:
                        admin = Admin.objects.get(email=email)
                        request.session['admin_id'] = admin.id  # مثلاً حفظ admin_id إذا تحتاجه
                        return redirect('responsible_dashboard')
                    except Admin.DoesNotExist:
                        pass

                    error = 'حسابك غير مرتبط بدور معرف.'
                else:
                    error = '❌ كلمة المرور غير صحيحة.'
    else:
        form = LoginForm()

    return render(request, 'accounts/login.html', {'form': form, 'error': error})




def post_professors_ads(request):
    teacher = getattr(request.user, 'teacher_profile', None)  # تعيين teacher أولًا

    if request.method == 'POST':
        title = request.POST.get('title')
        content = request.POST.get('content')
        audience = request.POST.get('target-audience')
        a_type = request.POST.get('announcement-type')
        scheduled = request.POST.get('publish-date')
        semester = request.POST.get('semester')
        department = request.POST.get('department')

        print("عنوان:", title)
        print("المحتوى:", content)
        print("الفصل:", semester)
        print("جميع بيانات POST:", request.POST)

        if scheduled:
            try:
                scheduled_dt = datetime.fromisoformat(scheduled)
            except ValueError:
                scheduled_dt = now()
        else:
            scheduled_dt = now()

        is_published = scheduled_dt <= now()

        attachment = ''
        uploaded_files = request.FILES.getlist('announcement-files')
        if uploaded_files:
            attachment = uploaded_files[0].name

        teacher_full_name = f"{teacher.name} {teacher.second_name}" if teacher else ''
        teacher_id = teacher.id if teacher else None
        teacher_level = getattr(teacher, 'level', '')
        teacher_subject = getattr(teacher, 'subject', '')
        teacher_thumbnail = teacher.photo if teacher and teacher.photo else None

        ann = Announcement.objects.create(
            title=title,
            attachment=attachment,
            is_published=is_published,
            content=content,
            audience=audience,
            type=a_type,
            semester=semester,
            department=department,
            scheduled_publish=scheduled_dt,
            created_by_teacher=teacher,
            teacher_name=teacher_full_name,
            professor_ID=teacher_id,
            year=getattr(teacher, 'year', ''),
            level=teacher_level,
            subject=teacher_subject,
            thumbnail=teacher_thumbnail,  # استخدام المتغير هنا
        )

        for file in uploaded_files:
            AnnouncementFile.objects.create(announcement=ann, file=file, uploaded_by_teacher=teacher)

        return redirect('announcement_list_teacher')

    # في حالة GET 
    return render(request, 'accounts/post_professors_ads.html', {
        'teacher_name': f"{teacher.name} {teacher.second_name}" if teacher else '',
        'teacher_photo': teacher.photo.url if teacher and teacher.photo else '/static/images/default_profile.png',
    })




# عرض الإعلانات للأساتذة
def teacher_announcement_list(request):
    user = request.user
    teacher = getattr(user, 'teacher_profile', None)  # تأكد أن هذا هو اسم العلاقة الصحيح

    # فقط الإعلانات التي أضافها هذا الأستاذ
    announcements = Announcement.objects.filter(created_by_teacher=teacher).order_by('-scheduled_publish')

    liked_ids = []
    if user.is_authenticated:
        liked_ids = list(
            Like.objects.filter(user=user, announcement__in=announcements)
            .values_list('announcement_id', flat=True)
        )

    return render(request, 'accounts/announcement_list_teacher.html', {
        'announcements': announcements,
        'liked_ids': liked_ids,
    })

def get_teacher_announcements(request):
    teacher = getattr(request.user, 'teacher_profile', None)
    if not teacher:
        return JsonResponse({'announcements': []})

    announcements = Announcement.objects.filter(
        created_by_teacher=teacher
    ).order_by('-scheduled_publish')

    data = []
    for ann in announcements:
        data.append({
            'id': ann.id,
            'title': ann.title,
            'type': ann.type,
            'audience': ann.audience,
            'content': ann.content,
            'publishDate': localtime(ann.scheduled_publish).isoformat(),
            'teacherName': ann.teacher_name or '',
            'teacherPhoto': ann.created_by_teacher.photo.url if ann.created_by_teacher and ann.created_by_teacher.photo else '/static/images/default_profile.png',
            'files': [
                {
                    'name': f.file.name.split('/')[-1],
                    'url': f.file.url,
                    'type': f.file.file.file.content_type
                }
                for f in ann.files.all()
            ],
            'comments': [],
        })

    return JsonResponse({'announcements': data})




@csrf_exempt
def api_delete_announcement(request, announcement_id):
    teacher = getattr(request.user, 'teacher_profile', None)
    if request.method == 'POST' and teacher:
        try:
            ann = Announcement.objects.get(id=announcement_id, created_by_teacher=teacher)
            ann.delete()
            return JsonResponse({'success': True})
        except Announcement.DoesNotExist:
            return JsonResponse({'success': False, 'error': 'الإعلان غير موجود'}, status=404)
    return JsonResponse({'success': False, 'error': 'طلب غير صالح'}, status=400)



@csrf_exempt
def api_edit_announcement(request, announcement_id):
    teacher = getattr(request.user, 'teacher_profile', None)
    if request.method == 'POST' and teacher:
        try:
            ann = Announcement.objects.get(id=announcement_id, created_by_teacher=teacher)
            data = request.POST

            ann.title = data.get('title', ann.title)
            ann.content = data.get('content', ann.content)
            ann.audience = data.get('target-audience', ann.audience)
            ann.type = data.get('announcement-type', ann.type)
            ann.semester = data.get('semester', ann.semester)
            ann.department = data.get('department', ann.department)

            scheduled = data.get('publish-date')
            if scheduled:
                try:
                    ann.scheduled_publish = datetime.fromisoformat(scheduled)
                except ValueError:
                    ann.scheduled_publish = now()
            else:
                ann.scheduled_publish = now()

            ann.is_published = ann.scheduled_publish <= now()

            # حذف الملفات القديمة وإضافة الجديدة (إن وُجدت)
            if request.FILES:
                ann.files.all().delete()
                for file in request.FILES.getlist('announcement-files'):
                    AnnouncementFile.objects.create(
                        announcement=ann, file=file, uploaded_by_teacher=teacher
                    )
                ann.attachment = request.FILES['announcement-files'].name

            ann.save()
            return JsonResponse({'success': True})
        except Announcement.DoesNotExist:
            return JsonResponse({'success': False, 'error': 'الإعلان غير موجود'}, status=404)
    return JsonResponse({'success': False, 'error': 'طلب غير صالح'}, status=400)


def api_post_announcement(request):
    print(f"user: {request.user}, authenticated: {request.user.is_authenticated}")
    teacher = getattr(request.user, 'teacher_profile', None)
    print(f"teacher: {teacher}")

    if request.method == 'POST' and teacher:
       

        title = request.POST.get('title')
        content = request.POST.get('content')
        audience = request.POST.get('audience') or request.POST.get('target-audience')
        a_type = request.POST.get('type') or request.POST.get('announcement-type')
        scheduled = request.POST.get('publish_date') or request.POST.get('publish-date')
        semester = request.POST.get('semester')
        department = request.POST.get('department') or ''
        if scheduled:
            try:
                scheduled_dt = datetime.fromisoformat(scheduled)
            except ValueError:
                scheduled_dt = now()
        else:
            scheduled_dt = now()

        is_published = scheduled_dt <= now()

        ann = Announcement.objects.create(
            title=title,
            content=content,
            audience=audience,
            type=a_type,
            semester=semester,
            department=department,
            scheduled_publish=scheduled_dt,
            is_published=is_published,
            created_by_teacher=teacher,
            teacher_name=f"{teacher.name} {teacher.second_name}",
            professor_ID=teacher.id,
            # إضافة بقية الحقول إذا أردت
        )

        # حفظ الملفات المرفقة
        uploaded_files = request.FILES.getlist('files') or request.FILES.getlist('announcement-files')
        for file in uploaded_files:
            AnnouncementFile.objects.create(announcement=ann, file=file, uploaded_by_teacher=teacher)

        return JsonResponse({'success': True, 'id': ann.id})

    return JsonResponse({'success': False, 'error': 'طلب غير صالح أو غير مصرح'}, status=400)





@require_POST
def toggle_like(request):
    user = request.user
    announcement_id = request.POST.get('announcement_id')

    try:
        announcement = Announcement.objects.get(id=announcement_id)
    except Announcement.DoesNotExist:
        return JsonResponse({'error': 'الإعلان غير موجود'}, status=404)

    like, created = Like.objects.get_or_create(user=user, announcement=announcement)

    if not created:
        like.delete()
        liked = False
    else:
        liked = True

    like_count = announcement.likes.count()

    return JsonResponse({'liked': liked, 'like_count': like_count})


def get_likes(request, announcement_id):
    try:
        likes = Like.objects.filter(announcement_id=announcement_id).select_related('user')

        emoji_groups = defaultdict(list)

        for like in likes:
            user = like.user
            if hasattr(user, 'teacher_profile'):
                name = f"{user.teacher_profile.name} {user.teacher_profile.second_name}"
                photo_url = user.teacher_profile.photo.url if user.teacher_profile.photo else '/static/images/default_profile.png'
            elif hasattr(user, 'student_profile'):
                name = f"{user.student_profile.name} {user.student_profile.second_name}"
                photo_url = user.student_profile.photo.url if user.student_profile.photo else '/static/images/default_profile.png'
            else:
                name = user.username
                photo_url = '/static/images/default_profile.png'

            emoji_groups[like.emoji].append({
                'name': name,
                'photo': photo_url,
            })

        # تحويل القاموس إلى قائمة من الكائنات: [{emoji: '👍', users: [...]}, ...]
        data = [{'emoji': emoji, 'users': users} for emoji, users in emoji_groups.items()]

        return JsonResponse({'status': 'success', 'data': data})

    except Exception as e:
        print("Error in get_likes:", e)
        return JsonResponse({'status': 'error', 'message': 'حدث خطأ أثناء تحميل قائمة المتفاعلين'})
    

@csrf_exempt
def delete_reaction(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            announcement_id = data.get("announcement_id")
            user = request.user
            if not user.is_authenticated:
                return JsonResponse({"success": False, "message": "يجب تسجيل الدخول"})

            # حذف التفاعل الحالي للمستخدم على الإعلان (جميع التفاعلات إن أردت)
            Like.objects.filter(user=user, announcement_id=announcement_id).delete()

            return JsonResponse({"success": True})
        except Exception as e:
            print("Error in delete_reaction:", e)
            return JsonResponse({"success": False, "message": "خطأ في السيرفر"})
    return JsonResponse({"success": False, "message": "طريقة الطلب غير مدعومة"})

@require_POST
def react_to_announcement(request):
    data = json.loads(request.body)
    ann_id = data.get('announcement_id')
    emoji = data.get('emoji')
    user = request.user

    try:
        announcement = Announcement.objects.get(id=ann_id)
        like, created = Like.objects.update_or_create(
            user=user,
            announcement=announcement,
            defaults={"emoji": emoji}
        )
        return JsonResponse({'success': True})
    except Announcement.DoesNotExist:
        return JsonResponse({'success': False, 'error': 'الإعلان غير موجود'}, status=404)



def likes_count(request, announcement_id):
    count = Like.objects.filter(announcement_id=announcement_id).count()
    return JsonResponse({'count': count})










# عرض الإعلانات للطلاب
def student_announcement_list(request):
    announcements = Announcement.objects.filter(audience__in=['students', 'all'])
    return render(request, 'announcement_list_student.html', {'announcements': announcements})

def post_administrative_ads(request):
    return render(request, 'accounts/post_administrative_ads.html')




# عرض الإعلانات للإداريين
def admin_announcement_list(request):
    announcements = Announcement.objects.all()
    return render(request, 'announcement_list_admin.html', {'announcements': announcements})


















@require_GET
def get_students_by_semester(request):
    semester_code = request.GET.get('semester', '').upper()

    if not semester_code:
        return JsonResponse({'error': 'Semester is required'}, status=400)

    try:
        # تحديد الفصل والمسار بناءً على الرمز
        semester = None
        branch = None

        if semester_code in ['SB5', 'SB6']:
            semester = 'S' + semester_code[-1]  # S5 أو S6
            branch = 'environment_path'
        elif semester_code in ['ST5', 'ST6']:
            semester = 'S' + semester_code[-1]  # S5 أو S6
            branch = 'planning_path'
        elif semester_code in ['S1', 'S2', 'S3', 'S4']:
            semester = semester_code
        else:
            return JsonResponse({'error': 'رمز فصل غير معروف'}, status=400)

        filters = {'semester': semester}
        if branch:
            filters['branch'] = branch

        students = Student.objects.filter(**filters).values(
            'name', 'second_name', 'email', 'specialization', 'address',
            'semester', 'enrollment_date', 'status', 'photo'
        )
        return JsonResponse(list(students), safe=False)

    except Exception as e:
        return JsonResponse({'error': f'⚠️ {str(e)}'}, status=500)

@require_GET
def get_teachers(request):
    semester = request.GET.get('semester', '').upper()
    track_code = request.GET.get('track')

    track_map = {
        'SB5': ('S5', 'environment_path'),
        'ST5': ('S5', 'planning_path'),
        'SB6': ('S6', 'environment_path'),
        'ST6': ('S6', 'planning_path'),
    }

    try:
        if track_code in track_map:
            semester_val, track_val = track_map[track_code]
            assignments = TeachingAssignment.objects.filter(
                semester=semester_val,
                track=track_val
            ).select_related('teacher')
        elif semester:
            assignments = TeachingAssignment.objects.filter(
                semester=semester
            ).select_related('teacher')
        else:
            return JsonResponse({'error': 'Semester or track required'}, status=400)

        unique_teachers = {}
        for assignment in assignments:
            t = assignment.teacher
            if t.id not in unique_teachers:
                unique_teachers[t.id] = {
                    'name': t.name,
                    'second_name': t.second_name,
                    'specialization': t.get_specialization_display(),
                    'hire_date': t.hire_date,
                    'branch': t.get_branch_display(),
                    'status': t.get_account_status_display(),
                    'photo': t.photo.url if t.photo else '',
                    'subjects': set()
                }
            unique_teachers[t.id]['subjects'].add(assignment.subject)

        data = []
        for t in unique_teachers.values():
            t['subjects'] = ', '.join(t['subjects'])
            data.append(t)

        # ✅ هنا الحل:
        return JsonResponse({'success': True, 'teachers': data})
    
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)}, status=500)








@csrf_exempt
def student_space(request):
    if request.method != 'POST':
        return JsonResponse({'success': False, 'error': 'Method not allowed'}, status=405)
    try:
        data = json.loads(request.body)
        id_card = data.get('id_card', '').strip()
        code_massar = data.get('code_massar', '').strip()  # غير major إلى code_massar

        print(f"Received id_card: '{id_card}', code_massar: '{code_massar}'")  # debug

        if not id_card or not code_massar:
            return JsonResponse({'success': False, 'error': 'الرجاء تعبئة جميع الحقول'})

        # البحث باستخدام id_card و code_massar مع تجاهل حالة الأحرف
        student = Student.objects.get(id_card__iexact=id_card, code_massar__iexact=code_massar)
        print(f"Found student: {student.name} {student.second_name} - Number: {student.student_number}")

        grades = Grade.objects.filter(student_number=student.student_number)
        print(f"Found {grades.count()} grades for student_number {student.student_number}")

        students_data = []
        for g in grades:
            students_data.append({
                'student_number': g.student_number,
                'level': g.semester,
                'subject': g.subject_id,
                'average': g.final_grade,
                'notes': g.grade_type,
                'first_name': student.name,
                'last_name': student.second_name,
                'id_card': student.id_card,
            })

        if not students_data:
            return JsonResponse({'success': False, 'error': 'لا توجد درجات لهذا الطالب'})

        return JsonResponse({'success': True, 'students': students_data})

    except Student.DoesNotExist:
        return JsonResponse({'success': False, 'error': 'الطالب غير موجود'})
    except Exception as e:
        print("Exception:", e)
        return JsonResponse({'success': False, 'error': str(e)})






@csrf_exempt
def upload_file(request):
    if request.method == 'POST':
        # تحقق تسجيل الدخول حسب الجلسة
        if not ('teacher_id' in request.session or 'admin_id' in request.session):
            return JsonResponse({'success': False, 'message': '❌ يجب تسجيل الدخول لرفع الملفات.'})

        form = UploadFileForm(request.POST, request.FILES)
        if form.is_valid():
            publication_type = form.cleaned_data['publication_type']
            semester = form.cleaned_data['semester']
            filename = form.cleaned_data['filename']
            uploaded_file = request.FILES['file']

            # خذ البريد الإلكتروني للأستاذ من قاعدة البيانات
            teacher_id = request.session.get('teacher_id')
            if not teacher_id:
                return JsonResponse({'success': False, 'message': '❌ لا يوجد أستاذ مسجل.'})

            from .models import Teacher
            teacher = Teacher.objects.filter(id=teacher_id).first()
            if not teacher:
                return JsonResponse({'success': False, 'message': '❌ الأستاذ غير موجود.'})

            teacher_email = teacher.email

            # مسار الحفظ
            upload_dir = os.path.join(settings.MEDIA_ROOT, 'uploads', 'files', teacher_email, semester, publication_type)
            os.makedirs(upload_dir, exist_ok=True)

            file_path = os.path.join(upload_dir, uploaded_file.name)

            with open(file_path, 'wb+') as destination:
                for chunk in uploaded_file.chunks():
                    destination.write(chunk)

            return JsonResponse({'success': True, 'message': 'تم رفع الملف بنجاح.'})
        else:
            return JsonResponse({'success': False, 'message': 'بيانات النموذج غير صحيحة.'})
    else:
        return JsonResponse({'success': False, 'message': 'طريقة الطلب غير مدعومة.'})




def retrieve_files(request):
    teacher_id = request.session.get('teacher_id')
    if not teacher_id:
        return JsonResponse({'success': False, 'message': '❌ يجب تسجيل الدخول.'})

    from .models import Teacher
    teacher = Teacher.objects.filter(id=teacher_id).first()
    if not teacher:
        return JsonResponse({'success': False, 'message': '❌ الأستاذ غير موجود.'})

    teacher_email = teacher.email

    base_dir = os.path.join(settings.MEDIA_ROOT, 'uploads', 'files', teacher_email)
    if not os.path.exists(base_dir):
        return JsonResponse({'success': True, 'type': 'semesters', 'items': []})

    semesters = []
    for item in os.listdir(base_dir):
        path = os.path.join(base_dir, item)
        if os.path.isdir(path):
            semesters.append(item)

    return JsonResponse({'success': True, 'type': 'semesters', 'items': semesters})


def retrieve_files_detail(request):
    teacher_id = request.session.get('teacher_id')
    if not teacher_id:
        return JsonResponse({'success': False, 'message': '❌ يجب تسجيل الدخول.'})

    from .models import Teacher
    teacher = Teacher.objects.filter(id=teacher_id).first()
    if not teacher:
        return JsonResponse({'success': False, 'message': '❌ الأستاذ غير موجود.'})

    teacher_email = teacher.email

    semester = request.GET.get('semester')
    if not semester:
        return JsonResponse({'success': False, 'message': '❌ الفصل غير محدد.'})

    base_dir = os.path.join(settings.MEDIA_ROOT, 'uploads', 'files', teacher_email, semester)
    if not os.path.exists(base_dir):
        return JsonResponse({'success': True, 'type': 'files', 'items': {}})

    types_dict = {}
    for type_folder in os.listdir(base_dir):
        type_path = os.path.join(base_dir, type_folder)
        if os.path.isdir(type_path):
            files = os.listdir(type_path)
            types_dict[type_folder] = files

    return JsonResponse({'success': True, 'type': 'files', 'items': types_dict})


def teacher_dashboard(request):
    print("📥 تم استدعاء دالة teacher_dashboard")
    teacher_id = request.session.get('teacher_id')
    print("📌 session[teacher_id]:", teacher_id)

    teacher = None
    if teacher_id:
        teacher = Teacher.objects.filter(id=teacher_id).first()
        print("👨‍🏫 الأستاذ:", teacher)

    if not teacher:
        return render(request, 'accounts/error.html', {
            'error_message': "❌ لم يتم العثور على بيانات الأستاذ. تأكد من تسجيل الدخول بشكل صحيح."
        })

    # ✅ استخدم teacher.photo بدلاً من profile_image
    photo_url = teacher.photo.url if teacher.photo else '/static/images/default_profile.png'

    context = {
        'teacher_email': teacher.email,
        'teacher_id': teacher.id,
        'profile_image': photo_url,  # استخدم المتغير الذي يستخدم في القالب
    }
    print("📤 context المرسل إلى القالب:", context)

    return render(request, 'accounts/teacher_dashboard.html', context)


@csrf_exempt
def upload_profile_image(request):
    teacher_id = request.session.get('teacher_id')
    if not teacher_id:
        return JsonResponse({'success': False, 'message': 'لم يتم تحديد الأستاذ'})

    teacher = Teacher.objects.filter(id=teacher_id).first()
    if not teacher:
        return JsonResponse({'success': False, 'message': 'الأستاذ غير موجود'})

    if request.method == 'POST' and request.FILES.get('image'):
        teacher.photo = request.FILES['image']
        teacher.save()
        return JsonResponse({'success': True, 'image_url': teacher.photo.url})

    return JsonResponse({'success': False, 'message': 'لم يتم رفع أي صورة'})


@csrf_exempt
def save_suggested_image(request):
    if request.method == 'POST':
        import json
        data = json.loads(request.body)
        image_url = data.get('image_url')

        teacher_id = request.session.get('teacher_id')
        if not teacher_id:
            return JsonResponse({'success': False, 'message': 'يجب تسجيل الدخول'})

        teacher = Teacher.objects.get(id=teacher_id)
        teacher.profile_image = image_url  # يُفترض أن تكون الصورة من static أو URL مباشر
        teacher.save()

        return JsonResponse({'success': True, 'image_url': image_url})

    return JsonResponse({'success': False, 'message': 'طلب غير صالح'})


def suggested_images_view(request):
    image_folder = os.path.join(settings.BASE_DIR, 'static', 'images', 'icon')
    image_files = []
    print(image_files)


    if os.path.exists(image_folder):
        for filename in os.listdir(image_folder):
            if filename.lower().endswith(('.png', '.jpg', '.jpeg', '.gif')):
                image_files.append(static(f'images/icon/{filename}'))

    return render(request, 'teacher_dashboard.html', {'images': image_files})






def advanced_entry(request):
    # ✨ الأولوية للجلسة وليس للـ GET
    teacher_id = request.session.get('teacher_id') or request.GET.get('teacher_id')
    grade_type = request.GET.get('type', 'regular')

    # حصر الدرجات حسب الأستاذ إذا وجد
    all_grades = Grade.objects.all()
    if teacher_id:
        all_grades = all_grades.filter(teacher_id=teacher_id)

    # استثناء الدرجات الفارغة سواء كانت None أو ''
    if grade_type == 'resit':
        all_grades = all_grades.exclude(resit_grade__isnull=True).exclude(resit_grade='')
    else:
        all_grades = all_grades.exclude(points__isnull=True).exclude(points='')

    # احصل على جميع الفصول الموجودة في الدرجات
    semesters = all_grades.values_list('semester', flat=True).distinct()

    grades_by_semester = []

    for semester in semesters:
        # جميع الطلاب النشطين في هذا الفصل
        all_students = Student.objects.filter(semester=semester, status='active')
        total_students = all_students.count()

        # الدرجات في هذا الفصل
        semester_grades = all_grades.filter(semester=semester)

        # الطلاب الذين لديهم درجات مدخلة (حتى لو كانت "absent")
        if grade_type == 'resit':
            students_with_grades = semester_grades.exclude(resit_grade__isnull=True).exclude(resit_grade='').values_list('student_number', flat=True).distinct()
        else:
            students_with_grades = semester_grades.exclude(points__isnull=True).exclude(points='').values_list('student_number', flat=True).distinct()

        count_with_grades = students_with_grades.count()
        count_without_grades = total_students - count_with_grades

        grades_for_display = []
        for grade in semester_grades:
            if grade_type == 'resit':
                display_grade = grade.resit_grade
                comment = grade.comments_resit
            else:
                display_grade = grade.points
                comment = grade.comments_regular

            grades_for_display.append({
                'student_number': grade.student_number,
                'subject_id': grade.subject_id,
                'display_grade': display_grade,
                'comment': comment,
            })

        grades_by_semester.append({
            'semester': semester,
            'grades': grades_for_display,
            'total_students': total_students,
            'count_with_grades': count_with_grades,
            'count_without_grades': count_without_grades,
            'students': all_students.exclude(student_number__in=students_with_grades),
        })

    context = {
        'grades_by_semester': grades_by_semester,
        'students_count': Student.objects.filter(status='active').count(),
        'grade_type': grade_type,
    }

    return render(request, 'accounts/advanced_entry.html', context)

@csrf_exempt
def ajax_bulk_entry(request, semester, grade_type):
    print("🔄 تم تلقي طلب لإدخال الدرجات.")
    
    if request.method != 'POST':
        print("❌ الطلب ليس من نوع POST.")
        return JsonResponse({'error': 'Invalid request'}, status=400)

    teacher_id = request.session.get('teacher_id')
    print(f"🧑‍🏫 معرف الأستاذ من الجلسة: {teacher_id}")
    if not teacher_id:
        print("❌ لم يتم العثور على الأستاذ في الجلسة.")
        return JsonResponse({'error': '❌ يجب تسجيل الدخول كأستاذ.'}, status=403)

    grade_val = request.POST.get('grade', '').strip().lower()
    comment = request.POST.get('comment', '')
    academic_year = "2024/2025"  # تأكد من التنسيق الصحيح للسنة الدراسية

    print(f"📥 الدرجة المستلمة: {grade_val}, تعليق: {comment}")
    if not grade_val:
        print("❌ لم يتم إرسال قيمة الدرجة.")
        return JsonResponse({'error': 'Missing grade'}, status=400)

    try:
        teacher = Teacher.objects.get(id=teacher_id)
        print(f"✅ تم العثور على الأستاذ: {teacher}")
    except Teacher.DoesNotExist:
        print("❌ الأستاذ غير موجود.")
        return JsonResponse({'error': 'الأستاذ غير موجود'}, status=404)

    assignments = TeachingAssignment.objects.filter(
        teacher=teacher,
        semester=semester,
    )


    print(f"📚 عدد المواد المسندة: {assignments.count()}")
    total_created = 0

    for assign in assignments:
        print(f"➡ معالجة المادة: {assign.subject} ({assign.subject_code}) - المجموعة: {assign.group}")

        students = Student.objects.filter(
            semester=semester,
            group=assign.group,
            status='active'
        )
        print(f"👨‍🎓 عدد الطلاب في هذه المجموعة: {students.count()}")

        for student in students:
            print(f"🔍 معالجة الطالب: {student.student_number} - {student.name}")

            existing = Grade.objects.filter(
                student_number=student.student_number,
                subject_id=assign.subject_code,
                semester=semester,
                academic_year=academic_year,
            ).first()

            if not existing:
                print("📄 لا توجد درجة مسبقة، سيتم إنشاء سجل جديد.")
                existing = Grade(
                    student_number=student.student_number,
                    subject_id=assign.subject_code,
                    semester=semester,
                    academic_year=academic_year,
                    teacher=teacher,
                )
            else:
                print("📄 تم العثور على سجل سابق للدرجة.")
                if existing.teacher_id != teacher.id:
                    existing.teacher = teacher

                if grade_type == 'regular' and existing.points is not None:
                    print("🚫 نقطة عادية موجودة مسبقاً، تجاوز.")
                    continue
                if grade_type == 'resit' and existing.resit_grade is not None:
                    print("🚫 نقطة استدراكية موجودة مسبقاً، تجاوز.")
                    continue

            # ✅ أضف هذا قبل existing.save()
            existing.user = request.user


            if grade_val == 'absent':
                print("🟡 الطالب غائب.")
                if grade_type == 'regular':
                    existing.points = 'absent'  # 👈 هذا التعديل
                    existing.grade = None
                    existing.final_grade = None
                    existing.comments_regular = comment or "Absent"
                    existing.has_regular = True
                    existing.grade_type = 'absent'
                else:
                    existing.resit_grade = 'absent'  # 👈 هذا التعديل
                    existing.final_grade = existing.points if existing.points not in [None, '', 'absent'] else None
                    existing.comments_resit = comment or "Absent"
                    existing.has_resit = True
                    existing.grade_type = 'absent'

            else:
                try:
                    score = float(grade_val)
                    print(f"✅ الدرجة الرقمية: {score}")
                except ValueError:
                    print(f"❌ تنسيق غير صالح للدرجة: {grade_val}")
                    return JsonResponse({'error': f'Invalid grade format: {grade_val}'}, status=400)

                if grade_type == 'regular':
                    existing.points = score
                    existing.grade = score
                    existing.final_grade = score
                    existing.comments_regular = comment
                    existing.has_regular = True
                    existing.grade_type = 'V'  # أو ما يناسبك
                else:
                    existing.resit_grade = score
                    existing.final_grade = score
                    existing.comments_resit = comment
                    existing.has_resit = True
                    existing.grade_type = 'V'  # أو ما يناسبك

            existing.save()
            print(f"💾 تم حفظ الدرجة للطالب {student.student_number}")
            total_created += 1

    print(f"✅ تم حفظ {total_created} من الدرجات بنجاح.")
    return JsonResponse({'status': 'ok', 'saved_count': total_created})


def get_students_for_entry(professor, semester, subject_code):
    # نحصل على جميع المهام التدريسية لهذا الأستاذ
    assignments = TeachingAssignment.objects.filter(
        professor=professor,
        semester=semester,
        subject__code=subject_code
    )

    students = []

    for assign in assignments:
        # جلب الطلاب الذين يوافقون معلومات المجموعة والتخصص والسنة
        group_students = Student.objects.filter(
            specialization=assign.specialization,
            year=assign.year,
            group=assign.group
        )

        for student in group_students:
            # محاولة جلب النقطة إن وجدت
            grade = Grade.objects.filter(
                student=student,
                subject=assign.subject,
                semester=semester
            ).first()

            students.append({
                'student_number': student.student_number,
                'name': student.name,
                'grade': grade.points if grade else '',
                'comment': grade.comment if grade else '',
                'subject_id': assign.subject.code,
                'display_grade': grade.points if grade else '',  # أو None
            })

    return students




@csrf_exempt
def clear_bulk_grades(request, semester, grade_type):
    if request.method == 'POST':
        if grade_type == 'resit':
            Grade.objects.filter(semester=semester).update(resit_grade=None, comments_resit="")
        else:
            Grade.objects.filter(semester=semester).update(points=None, comments_regular="")
        return JsonResponse({'status': 'cleared'})
    return JsonResponse({'error': 'Invalid method'}, status=400)





def manual_input(request):
    return render(request, 'accounts/manual_input.html')

@csrf_exempt
def save_grade(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)

            student_number = data.get('student_number')
            points = data.get('points')
            academic_year = data.get('academic_year', '2024/2025')
            comments = data.get('comments', '')
            validation_date = data.get('validation_date')
            exam_code = data.get('exam_code')
            exam_type = data.get('exam_type')  # "عادية" أو "استدراكية"
            semester = data.get('semester')  # ✅ الفصل المحدد من الواجهة

            if not semester:
                return JsonResponse({'success': False, 'error': '❌ لم يتم تحديد الفصل الدراسي.'})

            teacher_id = request.session.get('teacher_id')
            if teacher_id is None:
                return JsonResponse({'success': False, 'error': '❌ يرجى تسجيل الدخول كأستاذ.'})

            year = academic_year.split('/')[-1]
            assignment = TeachingAssignment.objects.filter(teacher_id=teacher_id, year=year, semester=semester).first()
            if not assignment:
                return JsonResponse({'success': False, 'error': '❌ لم يتم العثور على مادة للأستاذ في هذا الفصل الدراسي.'})

            subject_code = assignment.subject_code

            # جلب بيانات الطالب
            student = Student.objects.filter(student_number=student_number).first()
            if not student:
                return JsonResponse({'success': False, 'error': '❌ الطالب غير موجود في قاعدة البيانات.'})

            # تحديث فصل الطالب إذا كان مختلفاً عن المحدد
            if student.semester != semester:
                student.semester = semester
                student.save()

            try:
                if points == "absent":
                    points_value = None
                    grade_type = "absent"
                else:
                    points_value = float(points)
                    grade_type = "V" if points_value >= 10 else "N.V"
            except (ValueError, TypeError):
                return JsonResponse({'success': False, 'error': '❌ خطأ في إدخال النقاط.'})

            teacher = Teacher.objects.get(id=teacher_id)

            existing_grade = Grade.objects.filter(
                student_number=student_number,
                subject_id=subject_code,
                semester=semester,
                academic_year=academic_year
            ).first()

            if exam_type == "استدراكية":
                resit_grade = points_value
                regular_grade = existing_grade.grade if existing_grade else None
                final_grade = max(resit_grade or 0, regular_grade or 0)

                if existing_grade:
                    existing_grade.resit_grade = resit_grade
                    existing_grade.final_grade = final_grade
                    existing_grade.grade_type = grade_type
                    existing_grade.comments_resit = comments
                    existing_grade.validation_date = validation_date
                    existing_grade.exam_code = exam_code
                    existing_grade.has_resit = 1
                    existing_grade.updated_at = timezone.now()
                    existing_grade.teacher = teacher
                    existing_grade.professor_ID = teacher.professor_ID
                    existing_grade.save()
                else:
                    Grade.objects.create(
                        student_number=student_number,
                        subject_id=subject_code,
                        semester=semester,
                        academic_year=academic_year,
                        grade=None,
                        resit_grade=resit_grade,
                        final_grade=final_grade,
                        grade_type=grade_type,
                        comments_resit=comments,
                        has_resit=1,
                        has_regular=0,
                        validation_date=validation_date,
                        exam_code=exam_code,
                        teacher=teacher,
                        professor_ID=professor_ID,
                    )

            else:  # الدورة العادية
                final_grade = points_value

                if existing_grade:
                    existing_grade.points = points
                    existing_grade.grade = grade_value(points_value)
                    existing_grade.resit_grade = None
                    existing_grade.final_grade = final_grade
                    existing_grade.grade_type = grade_type
                    existing_grade.comments_regular = comments
                    existing_grade.validation_date = validation_date
                    existing_grade.exam_code = exam_code
                    existing_grade.has_regular = 1
                    existing_grade.updated_at = timezone.now()
                    existing_grade.teacher = teacher
                    existing_grade.professor_ID = teacher.professor_ID
                    existing_grade.save()
                else:
                    Grade.objects.create(
                        student_number=student_number,
                        subject_id=subject_code,
                        semester=semester,
                        academic_year=academic_year,
                        points=points,
                        grade=grade_value(points_value),
                        resit_grade=None,
                        final_grade=final_grade,
                        grade_type=grade_type,
                        comments_regular=comments,
                        has_regular=1,
                        has_resit=0,
                        validation_date=validation_date,
                        exam_code=exam_code,
                        teacher=teacher,
                        professor_ID=teacher.professor_ID,
                    )

            return JsonResponse({'success': True, 'message': '✅ تم حفظ النتيجة بنجاح'})

        except Exception as e:
            return JsonResponse({'success': False, 'error': f'❌ خطأ: {str(e)}'})


def grade_value(points_value):
    from decimal import Decimal, InvalidOperation
    try:
        return Decimal(points_value) if points_value is not None else None
    except InvalidOperation:
        return None


from django.db.models import Q
from django.views.decorators.csrf import csrf_exempt

@csrf_exempt
def get_student_info(request):
    student_number = request.GET.get('number', '').strip()
    student_name = request.GET.get('name', '').strip()
    second_name = request.GET.get('second_name', '').strip()
    id_card = request.GET.get('id_card', '').strip()
    code_massar = request.GET.get('code_massar', '').strip()
    semester = request.GET.get('semester', '').strip()

    try:
        teacher_id = request.session.get("teacher_id")
        if not teacher_id:
            return JsonResponse({"error": "يرجى تسجيل الدخول كأستاذ."})

        queries = Q()
        if student_number:
            queries |= Q(student_number__iexact=student_number)
        if student_name:
            queries |= Q(name__icontains=student_name) | Q(second_name__icontains=student_name)
        if second_name:
            queries |= Q(second_name__icontains=second_name)
        if id_card:
            queries |= Q(id_card__icontains=id_card)
        if code_massar:
            queries |= Q(code_massar__icontains=code_massar)

        if not queries:
            return JsonResponse({"error": "يرجى إدخال رقم أو اسم أو رقم بطاقة أو كود مسار للبحث."})

        if semester:
            queries &= Q(semester__iexact=semester)

        student = Student.objects.filter(queries).first()
        if not student:
            return JsonResponse({"error": "لم يتم العثور على بيانات للطالب في الفصل المحدد."})

        # ✅ نضيف teacher_id كشرط
        grades_query = Grade.objects.filter(
            student_number=student.student_number,
            teacher_id=teacher_id
        )

        if semester:
            grades_query = grades_query.filter(semester__iexact=semester)

        latest_grade = grades_query.order_by('-created_at').first()
        points = latest_grade.points if latest_grade else ""
        comments = latest_grade.comments_regular if latest_grade else ""

        data = {
            "student_number": student.student_number,
            "name": student.name,
            "second_name": student.second_name,
            "id_card": student.id_card,
            "code_massar": student.code_massar,
            "points": points,
            "comments": comments
        }
        return JsonResponse(data)

    except Exception as e:
        return JsonResponse({"error": str(e)})


def teacher_students_by_semester(request):
    teacher_id = request.session.get("teacher_id")
    semester = request.GET.get("semester", "").strip()

    if not teacher_id:
        return JsonResponse({"success": False, "error": "لم يتم التعرف على الأستاذ."})

    if not semester:
        return JsonResponse({"success": False, "error": "لم يتم تحديد الفصل."})

    try:
        grades = Grade.objects.filter(
            teacher_id=teacher_id,
            semester__iexact=semester
        )

        student_numbers = grades.values_list('student_number', flat=True).distinct()

        if not student_numbers:
            return JsonResponse({"success": True, "students": [], "message": "لا توجد درجات لطلاب هذا الفصل."})

        students = Student.objects.filter(student_number__in=student_numbers)

        student_map = {s.student_number: s for s in students}

        student_results = {}
        for g in grades:
            sn = g.student_number
            if sn not in student_results:
                student_results[sn] = {
                    "student_number": sn,
                    "name": getattr(student_map.get(sn), "name", ""),
                    "second_name": getattr(student_map.get(sn), "second_name", ""),
                    "grades": []
                }
            student_results[sn]["grades"].append({
                "points": g.points,
                "subject_id": g.subject_id,
                "semester": g.semester,
                "comments": getattr(g, "comments", ""),
                "exam_type": getattr(g, "exam_type", ""),
            })

        return JsonResponse({"success": True, "students": list(student_results.values())})

    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)})


def get_teacher_semesters(request):
    teacher_id = request.session.get("teacher_id")
    if not teacher_id:
        return JsonResponse({"success": False, "error": "الأستاذ غير معروف"})

    try:
        semesters = (
            TeachingAssignment.objects
            .filter(teacher_id=teacher_id)
            .values_list("semester", flat=True)
            .distinct()
        )
        return JsonResponse({"success": True, "semesters": list(semesters)})
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)})


def start_manual_input(request):
    # يمكنك تعديل هذا لاحقًا حسب المطلوب
    return render(request, 'accounts/manual_input.html')



def teacher_students(request):
    teacher_id = request.session.get("teacher_id")
    if not teacher_id:
        return JsonResponse({"success": False, "error": "❌ لم يتم التعرف على الأستاذ."})

    try:
        grades = Grade.objects.filter(teacher_id=teacher_id).select_related('teacher')
        student_numbers = grades.values_list('student_number', flat=True)

        students = Student.objects.filter(student_number__in=student_numbers)
        student_map = {s.student_number: s for s in students}

        result = []
        for g in grades:
            student = student_map.get(g.student_number)
            result.append({
                "student_number": g.student_number,
                "points": g.points,
                "subject_id": g.subject_id,
                "semester": g.semester,
                "name": getattr(student, "name", ""),
                "second_name": getattr(student, "second_name", ""),
            })

        return JsonResponse({"success": True, "students": result})

    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)})


def students_directory(request):
    teacher_id = request.session.get("teacher_id")
    if not teacher_id:
        return JsonResponse({"success": False, "error": "❌ لم يتم التعرف على الأستاذ."})

    try:
        # جلب كل الدرجات المرتبطة بالأستاذ
        grades = Grade.objects.filter(teacher_id=teacher_id).select_related('teacher')
        student_numbers = grades.values_list('student_number', flat=True).distinct()

        # جلب الطلاب المرتبطين بتلك الأرقام
        students = Student.objects.filter(student_number__in=student_numbers)

        # عمل مَجمَع البيانات لعرضها
        student_data = []
        student_map = {s.student_number: s for s in students}

        for grade in grades:
            student = student_map.get(grade.student_number)
            if student:
                # اختيار النقطة النهائية حسب وجود الاستدراكية أو العادية
                if grade.has_resit and grade.resit_grade is not None:
                    last_points = grade.resit_grade
                else:
                    last_points = grade.points

                student_data.append({
                    "id": student.id,
                    "student_number": student.student_number,
                    "name": student.name,
                    "second_name": student.second_name,
                    "code_massar": student.code_massar,
                    "id_card": student.id_card,
                    "semester": student.semester,
                    "grade_type": grade.grade_type,
                    "academic_year": grade.academic_year,
                    "points": last_points,  # هنا نعرض النقطة المختارة
                    "grade": grade.grade,
                    "comments_regular": grade.comments_regular,
                    "resit_grade": grade.resit_grade,
                    "comments_resit": grade.comments_resit,
                    "final_grade": grade.final_grade,
                    "subject_id": grade.subject_id,
                    "semester": grade.semester,
                })

        return render(request, 'accounts/students_directory.html', {'students': student_data})

    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)})


def parse_float(value):
    if not value:
        return None
    try:
        value = value.replace(',', '.')  # استبدال الفاصلة بالنقطة
        return float(value)
    except (ValueError, AttributeError):
        return None

def edit_student_from_directory(request, student_number):
    student = get_object_or_404(Student, student_number=student_number)
    grade = Grade.objects.filter(student_number=student_number).first()

    if request.method == 'POST':
        exam_type = request.POST.get('exam_type', 'normal')  # "normal" أو "resit"

        if exam_type == 'normal':
            points_str = request.POST.get('points', grade.points if grade else '')
            comments = request.POST.get('comments', grade.comments_regular if grade else '')
            resit_grade_str = grade.resit_grade if grade else ''
            comments_resit = grade.comments_resit if grade else ''

            points = parse_float(points_str)
            resit_grade = parse_float(resit_grade_str)
            final_grade = points

        else:
            points_str = grade.points if grade else ''
            comments = grade.comments_regular if grade else ''
            resit_grade_str = request.POST.get('resit_grade', grade.resit_grade if grade else '')
            comments_resit = request.POST.get('comments_resit', grade.comments_resit if grade else '')

            points = parse_float(points_str)
            resit_grade = parse_float(resit_grade_str)

            if resit_grade is not None and points is not None:
                final_grade = max(resit_grade, points)
            elif resit_grade is not None:
                final_grade = resit_grade
            elif points is not None:
                final_grade = points
            else:
                final_grade = None

        if grade:
            grade.points = points
            grade.resit_grade = resit_grade
            grade.comments_regular = comments
            grade.comments_resit = comments_resit
            grade.grade = final_grade
            grade.final_grade = final_grade
            grade.save()
        else:
            Grade.objects.create(
                student_number=student.student_number,
                points=points,
                resit_grade=resit_grade,
                comments_regular=comments,
                comments_resit=comments_resit,
                grade=final_grade,
                final_grade=final_grade,
                # أضف بقية الحقول المطلوبة مثل teacher_id, subject_id ...
            )

        messages.success(request, "✅ تم تعديل بيانات الطالب بنجاح.")
        return redirect('students_directory')

    return render(request, 'accounts/edit_student_from_directory.html', {'student': student, 'grade': grade})

def delete_student_grades(request, student_number):
    if request.method == 'POST':
        # حذف جميع الدرجات للطالب
        deleted_count, _ = Grade.objects.filter(student_number=student_number).delete()

        messages.success(request, f"✅ تم حذف {deleted_count} نتيجة/نتائج للطالب رقم {student_number}.")
        return redirect('students_directory')

    # في حال GET أو غيرها، يمكن عرض تأكيد الحذف مثلاً
    return render(request, 'accounts/confirm_delete_student.html', {'student_number': student_number})





def handle_exam_submission(request):
    if request.method == "POST":
        student_number = request.POST.get("student_number")
        subject_id = request.POST.get("subject_id")
        exam_type = request.POST.get("exam_type")  # "عادية" أو "استدراكية"
        points = float(request.POST.get("points"))
        academic_year = request.POST.get("academic_year")
        semester = request.POST.get("semester")
        comments = request.POST.get("comments", "")
        teacher = request.user.teacher  # تأكد أن المستخدم مرتبط بموديل Teacher
        professor_ID = request.user.username

        try:
            existing_grade = Grade.objects.get(
                student_number=student_number,
                subject_id=subject_id,
                academic_year=academic_year,
                semester=semester
            )

            if exam_type == "استدراكية":
                existing_grade.resit_grade = points
                existing_grade.final_grade = max(existing_grade.grade or 0, points)
                existing_grade.comments = comments
                existing_grade.updated_at = timezone.now()
                existing_grade.save()
            else:
                # لا تفعل شيئًا إذا كان السجل موجود والدورة "عادية"
                pass

        except Grade.DoesNotExist:
            grade = points if exam_type == "عادية" else None
            resit_grade = points if exam_type == "استدراكية" else None
            final_grade = points

            Grade.objects.create(
                student_number=student_number,
                subject_id=subject_id,
                grade=grade,
                resit_grade=resit_grade,
                final_grade=final_grade,
                grade_type="",
                semester=semester,
                academic_year=academic_year,
                comments=comments,
                teacher=teacher,
                professor_ID=professor_ID,
                created_at=timezone.now(),
                updated_at=timezone.now()
            )






























def add_teacher_view(request):
    error = ''
    success = False

    if request.method == 'POST':
        teacher_form = TeacherForm(request.POST, request.FILES)
        semester = request.POST.get('semester', '')
        teaching_form = TeachingAssignmentForm(request.POST, initial={'semester': semester})

        if teacher_form.is_valid() and teaching_form.is_valid():
            email = teacher_form.cleaned_data['email']
            password = teacher_form.cleaned_data['password']
            id_card = teacher_form.cleaned_data['id_card']

            # ✅ تحقق من التكرار أولاً
            if Teacher.objects.filter(email=email).exists():
                error = "❌ هذا البريد الإلكتروني مستخدم بالفعل لأستاذ."
            elif Teacher.objects.filter(id_card=id_card).exists():
                error = "❌ رقم البطاقة الوطنية مستخدم بالفعل لأستاذ."
            elif User.objects.filter(username=email).exists():
                error = "❌ هذا البريد الإلكتروني مستخدم لحساب مستخدم آخر."
            else:
                # ✅ إنشاء المستخدم أولاً
                user = User.objects.create_user(
                    username=email,
                    email=email,
                    password=password
                )

                # ✅ إنشاء الأستاذ وربطه بالمستخدم
                teacher = Teacher.objects.create(
                    user=user,
                    name=teacher_form.cleaned_data['name'],
                    second_name=teacher_form.cleaned_data['second_name'],
                    email=email,
                    role=teacher_form.cleaned_data['role'],
                    id_card=id_card,
                    employee_number=teacher_form.cleaned_data['employee_number'],
                    level=teacher_form.cleaned_data['level'],
                    contact=teacher_form.cleaned_data['contact'],
                    dob=teacher_form.cleaned_data['dob'],
                    address=teacher_form.cleaned_data['address'],
                    ville=teacher_form.cleaned_data['ville'],
                    branch=teacher_form.cleaned_data['branch'],
                    specialization=teacher_form.cleaned_data['specialization'],
                    university=teacher_form.cleaned_data['university'],
                    gender=teacher_form.cleaned_data['gender'],
                    nationality=teacher_form.cleaned_data['nationality'],
                    marital_status=teacher_form.cleaned_data['marital_status'],
                    degree=teacher_form.cleaned_data['degree'],
                    hire_date=teacher_form.cleaned_data['hire_date'],
                    employment_type=teacher_form.cleaned_data['employment_type'],
                    teaching_mode=teacher_form.cleaned_data['teaching_mode'],
                    teaching_language=teacher_form.cleaned_data['teaching_language'],
                    account_status=teacher_form.cleaned_data['account_status']
                )

                if 'profile_image' in request.FILES:
                    teacher.profile_image = request.FILES['profile_image']
                    teacher.save()

                # ✅ إنشاء مهمة التدريس بعد التأكد
                assignment = teaching_form.save(commit=False)
                assignment.teacher = teacher

                already_assigned = TeachingAssignment.objects.filter(
                    teacher=teacher,
                    semester=assignment.semester,
                    subject=assignment.subject
                ).exists()

                if not already_assigned:
                    assignment.save()
                    success = True
                    teacher_form = TeacherForm()
                    teaching_form = TeachingAssignmentForm()
                    print("✅ تم حفظ الأستاذ ومهمة التدريس بنجاح")
                else:
                    error = "⚠️ هذا الأستاذ مُسجل مسبقًا لتدريس هذه المادة في نفس الفصل."
        else:
            error = "❌ هناك خطأ في تعبئة الحقول. يرجى التأكد."

    else:
        teacher_form = TeacherForm()
        teaching_form = TeachingAssignmentForm()

    return render(request, 'accounts/add_teacher.html', {
        'teacher_form': teacher_form,
        'teaching_form': teaching_form,
        'error': error,
        'success': success
    })




def your_view(request):
    semester = None
    if request.method == 'POST':
        semester = request.POST.get('semester')
        form = TeacherForm(request.POST, semester=semester)
        if form.is_valid():
            form.save()
            # redirect أو أي شيء آخر
    else:
        semester = None
        form = TeacherForm(semester=semester)


    return render(request, 'your_template.html', {'form': form})

def show_teachers_view(request):
    teachers = Teacher.objects.all()
    return render(request, 'accounts/show_teachers.html', {'teachers': teachers})

def edit_teacher_view(request, teacher_id):
    teacher = get_object_or_404(Teacher, id=teacher_id)
    assignments = TeachingAssignment.objects.filter(teacher=teacher)

    if request.method == 'POST':
        form = TeacherForm(request.POST, request.FILES, instance=teacher)
        if form.is_valid():
            teacher = form.save(commit=False)
            password = form.cleaned_data.get('password')

            # تحديث بيانات User المرتبط
            user = teacher.user  # كائن المستخدم المرتبط

            # تحديث اسم المستخدم والبريد إذا تغير
            new_email = form.cleaned_data.get('email')
            if new_email and new_email != user.email:
                user.email = new_email
                user.username = new_email  # إذا كان اسم المستخدم هو البريد
                user.save()

            # تحديث كلمة المرور إذا تم إدخالها
            if password:
                user.set_password(password)
                user.save()

            # حفظ بيانات الأستاذ (باقي الحقول)
            first_name = form.cleaned_data.get('name').split()[0].lower()
            emp_number = form.cleaned_data.get('employee_number', '')
            last_three = emp_number[-3:] if len(emp_number) >= 3 else ''
            teacher.professor_ID = f"{first_name}{last_three}"
            teacher.save()

            messages.success(request, "✔ تم تحديث بيانات الأستاذ بنجاح.")
            return redirect('show_teachers')
        else:
            messages.error(request, "❌ حدث خطأ في البيانات، يرجى التأكد من صحة الحقول.")
    else:
        form = TeacherForm(instance=teacher)
        form.fields['password'].initial = ''

    return render(request, 'accounts/edit_teacher.html', {
        'form': form,
        'teacher': teacher,
        'assignments': assignments,
    })


def add_assignment_view(request, teacher_id):
    teacher = get_object_or_404(Teacher, id=teacher_id)

    if request.method == 'POST':
        semester = request.POST.get('semester')
        subject = request.POST.get('subject')
        subject_code = request.POST.get('subject_code')
        year = request.POST.get('year')
        credits = request.POST.get('credits') or 0
        group = request.POST.get('group')
        track = request.POST.get('track')  # ✅ استخراج المسار

        # تحقق من عدم التكرار
        exists = TeachingAssignment.objects.filter(
            teacher=teacher,
            semester=semester,
            subject_code=subject_code,
            year=year
        ).exists()

        if not exists:
            TeachingAssignment.objects.create(
                teacher=teacher,
                semester=semester,
                subject=subject,
                subject_code=subject_code,
                year=year,
                credits=credits,
                group=group,
                track=track  # ✅ حفظ المسار
            )
            messages.success(request, "✅ تم إضافة المادة بنجاح.")
        else:
            messages.error(request, "❌ هذا الأستاذ يدرّس هذه المادة بالفعل.")
    else:
        messages.error(request, "❌ طلب غير صالح.")

    return redirect('list_teachers')






# في views.py
def list_teachers_view(request):
    teachers = Teacher.objects.all().prefetch_related('teachingassignment_set')

    # تحويل البيانات إلى قائمة dictionaries لتمريرها إلى JavaScript
    teachers_data = list(teachers.values(
        'id', 'name', 'second_name', 'email',
        'role', 'level', 'specialization', 'university', 'account_status'
    ))


    teachers_json = json.dumps(teachers_data, cls=DjangoJSONEncoder)

    return render(request, 'accounts/list_teachers.html', {
        'teachers': teachers,
        'teachers_json': teachers_json,
        'subjects': TeachingAssignment.objects.values_list('subject', flat=True).distinct(),
        'semester_choices': TeachingAssignmentForm.SEMESTER_CHOICES,
        'semester_subjects_map': TeachingAssignmentForm.semester_subjects_map

    })

def list_teacher_assignments(request, teacher_id):
    teacher = Teacher.objects.get(id=teacher_id)
    assignments = TeachingAssignment.objects.filter(teacher=teacher)
    # اجلب كل الأساتذة فقط إذا القالب يحتاجهم، أو قم بتعديل القالب لاحقًا
    teachers = Teacher.objects.all().prefetch_related('teachingassignment_set')
    return render(request, 'accounts/list_teachers.html', {
        'teachers': teachers,
        'current_teacher': teacher,
        'assignments': assignments,
    })


SEMESTER_SUBJECTS_MAP = {
    'S1': [
        {'id': 'general_geomorphology', 'name': 'جيومورفولوجيا عامة', 'code': 'GG01'},
        {'id': 'map_analysis', 'name': 'قراءة وتحليل الخرائط الطبوغرافية', 'code': 'MA02'},
        # أكمل بقية المواد
    ],
    'S2': [
        {'id': 'climate', 'name': 'المناخ', 'code': 'CL03'},
        {'id': 'modern_sociology', 'name': 'الاتجاهات الكلاسيكية الحديثة', 'code': 'MS04'},
        # أكمل بقية المواد
    ],
    # أكمل بقية الفصول
}

def ajax_load_subjects(request):
    semester = request.GET.get('semester')
    subjects = SEMESTER_SUBJECTS_MAP.get(semester, [])
    return JsonResponse({'subjects': subjects})


def ajax_get_subject_code(request):
    subject_id = request.GET.get('subject_id')
    for subjects in SEMESTER_SUBJECTS_MAP.values():
        for subject in subjects:
            if subject['id'] == subject_id:
                return JsonResponse({'code': subject['code']})
    return JsonResponse({'error': 'لم يتم العثور على المادة'}, status=404)


def edit_assignment_view(request, assignment_id):
    assignment = get_object_or_404(TeachingAssignment, id=assignment_id)
    teacher_id = assignment.teacher.id  # نحتفظ بمعرف الأستاذ

    if request.method == 'POST':
        # تحديث بيانات المادة من البيانات المرسلة
        assignment.semester = request.POST.get('semester')
        assignment.track = request.POST.get('track')
        assignment.subject = request.POST.get('subject')
        assignment.subject_code = request.POST.get('subject_code')
        assignment.year = request.POST.get('year')
        assignment.credits = request.POST.get('credits') or 0
        assignment.group = request.POST.get('group')
        assignment.save()

        # إعادة التوجيه لصفحة عرض قائمة الأساتذة والمواد
        return redirect('list_teachers')  # أو اسم URL الصحيح

    # إذا جاء GET يمكن ببساطة إعادة التوجيه أو إظهار خطأ لأنك لا تريد صفحة مستقلة
    return redirect('list_teachers')


def get_assignment_data(request, assignment_id):
    assignment = get_object_or_404(TeachingAssignment, id=assignment_id)
    data = {
        'id': assignment.id,
        'semester': assignment.semester,
        'track': assignment.track,  # ⬅️ أضف هذا السطر
        'subject': assignment.subject,
        'subject_code': assignment.subject_code,
        'year': assignment.year,
        'credits': assignment.credits,
        'group': assignment.group,
    }
    return JsonResponse(data)



def delete_assignment_view(request, assignment_id):
    assignment = get_object_or_404(TeachingAssignment, id=assignment_id)
    teacher_id = assignment.teacher.id

    assignment.delete()
    messages.success(request, "تم حذف المادة بنجاح.")
    return redirect('teacher_assignments', teacher_id=teacher_id)




def delete_teacher_view(request, teacher_id):
    teacher = get_object_or_404(Teacher, id=teacher_id)
    
    # حذف مباشر بدون تأكيد، بأي طريقة طلب
    teacher.delete()
    messages.success(request, "✔ تم حذف الأستاذ بنجاح.")
    return redirect('show_teachers')


































def add_student_view(request):
    if request.method == "POST":
        form = StudentForm(request.POST, request.FILES)
        if form.is_valid():
            # إنشاء حساب User أولاً
            email = form.cleaned_data['email']
            password = form.cleaned_data['password']
            user = User.objects.create_user(username=email, email=email, password=password)

            # حفظ النموذج مع ربط المستخدم
            student = form.save(commit=False)
            student.user = user

            # حفظ صورة الطالب إن وجدت
            if request.FILES.get('photo'):
                student.photo = request.FILES['photo']

            student.save()
            messages.success(request, "✔ تم حفظ الطالب بنجاح.")
            return redirect('add_student')
    else:
        form = StudentForm()

    return render(request, 'accounts/add_student.html', {'form': form})

def generate_student_number(request):
    semester = request.GET.get('semester')
    if semester:
        base_numbers = {
            'S1': 1000,
            'S2': 2000,
            'S3': 3000,
            'S4': 4000,
            'S5': 5000,
            'S6': 6000,
        }
        base = base_numbers.get(semester, 9000)
        count = Student.objects.filter(semester=semester).count()
        number = base + count + 1
        return JsonResponse({'number': number})
    return JsonResponse({'number': ''})

def show_students_view(request):
    students = Student.objects.all().order_by('-id')
    return render(request, 'accounts/show_students.html', {'students': students})

def edit_student_view(request, student_id):
    student = get_object_or_404(Student, pk=student_id)
    if request.method == 'POST':
        form = StudentForm(request.POST, request.FILES, instance=student)
        if form.is_valid():
            form.save()
            messages.success(request, "✔ تم تحديث بيانات الطالب بنجاح.")
            return redirect('show_students')
    else:
        form = StudentForm(instance=student)
    return render(request, 'accounts/edit_student.html', {'form': form})

def delete_student_view(request, student_id):
    student = get_object_or_404(Student, pk=student_id)
    student.delete()
    messages.success(request, f"✔ تم حذف الطالب {student.name} {student.second_name} بنجاح.")
    return redirect('show_students')








def add_admin_view(request):
    error = ''
    success = False

    if request.method == 'POST':
        form = AdminForm(request.POST, request.FILES)
        if form.is_valid():
            email = form.cleaned_data['email']
            password = form.cleaned_data['password']

            if Admin.objects.count() >= 5:
                error = "❌ لا يمكن إضافة إداري جديد، تم الوصول للحد الأقصى (5 إداريين)."
            elif Admin.objects.filter(email=email).exists():
                error = "❌ هذا البريد الإلكتروني مستخدم بالفعل."
            elif Admin.objects.filter(id_card=form.cleaned_data['id_card']).exists():
                error = "❌ رقم البطاقة الوطنية مستخدم بالفعل."
            elif User.objects.filter(username=email).exists():
                error = "❌ هذا البريد الإلكتروني مستخدم في حساب مستخدم آخر."
            else:
                # 🧠 إنشاء حساب مستخدم أولاً
                user = User.objects.create_user(
                    username=email,
                    email=email,
                    password=password
                )

                # ثم ربطه بالإداري
                admin = Admin.objects.create(
                    user=user,
                    name=form.cleaned_data['name'],
                    second_name=form.cleaned_data['second_name'],
                    email=email,
                    phone=form.cleaned_data['phone'],
                    id_card=form.cleaned_data['id_card'],
                    department=form.cleaned_data['department'],
                    gender=form.cleaned_data['gender'],
                    birth_date=form.cleaned_data['birth_date'],
                    address=form.cleaned_data['address'],
                    hire_date=form.cleaned_data['hire_date'],
                    role=form.cleaned_data['role'],
                    nationality=form.cleaned_data['nationality'],
                    marital_status=form.cleaned_data['marital_status'],
                    education_level=form.cleaned_data['education_level'],
                    employment_type=form.cleaned_data['employment_type'],
                    account_status=form.cleaned_data['account_status'],
                    admin_notes=form.cleaned_data['admin_notes'],
                    permissions=form.cleaned_data['permissions'],
                    last_login=None,
                )

                if 'profile_image' in request.FILES:
                    admin.profile_image = request.FILES['profile_image']
                    admin.save()

                success = True
                form = AdminForm()
    else:
        form = AdminForm()

    return render(request, 'accounts/add_admin.html', {
        'form': form,
        'error': error,
        'success': success,
    })



def show_admins_view(request):
    admins = Admin.objects.all()
    return render(request, 'accounts/show_admins.html', {'admins': admins})


def edit_admin_view(request, admin_id):
    admin = get_object_or_404(Admin, id=admin_id)

    if request.method == 'POST':
        form = AdminForm(request.POST, request.FILES)
        if form.is_valid():
            # تحقق من عدم تكرار البريد أو رقم البطاقة لاداريين آخرين (باستثناء الإداري الحالي)
            email = form.cleaned_data['email']
            id_card = form.cleaned_data['id_card']
            if Admin.objects.exclude(id=admin_id).filter(email=email).exists():
                messages.error(request, "❌ هذا البريد الإلكتروني مستخدم بالفعل من قبل إداري آخر.")
            elif Admin.objects.exclude(id=admin_id).filter(id_card=id_card).exists():
                messages.error(request, "❌ رقم البطاقة الوطنية مستخدم بالفعل من قبل إداري آخر.")
            else:
                # تحديث بيانات الإداري
                admin.name = form.cleaned_data['name']
                admin.second_name = form.cleaned_data['second_name']
                admin.email = email
                admin.phone = form.cleaned_data['phone']
                admin.id_card = id_card
                admin.department = form.cleaned_data['department']
                # كلمة المرور: إذا تم إدخال كلمة جديدة يتم تحديثها، وإلا تبقى كما هي
                password = form.cleaned_data['password']
                if password:
                    admin.password = make_password(password)
                admin.gender = form.cleaned_data['gender']
                admin.birth_date = form.cleaned_data['birth_date']
                admin.address = form.cleaned_data['address']
                admin.hire_date = form.cleaned_data['hire_date']
                admin.role = form.cleaned_data['role']
                admin.nationality = form.cleaned_data['nationality']
                admin.marital_status = form.cleaned_data['marital_status']
                admin.education_level = form.cleaned_data['education_level']
                admin.employment_type = form.cleaned_data['employment_type']
                admin.account_status = form.cleaned_data['account_status']
                admin.admin_notes = form.cleaned_data['admin_notes']
                admin.permissions = form.cleaned_data['permissions']

                if 'profile_image' in request.FILES:
                    admin.profile_image = request.FILES['profile_image']

                admin.save()
                messages.success(request, "✔ تم تحديث بيانات الإداري بنجاح.")
                return redirect('show_admins')  # بعد التعديل نعيد لقائمة الإداريين
    else:
        # GET: تعبئة النموذج ببيانات الإداري الحالي
        initial_data = {
            'name': admin.name,
            'second_name': admin.second_name,
            'email': admin.email,
            'phone': admin.phone,
            'id_card': admin.id_card,
            'department': admin.department,
            'password': '',  # كلمة المرور فارغة افتراضياً (لتغييرها فقط)
            'gender': admin.gender,
            'birth_date': admin.birth_date,
            'address': admin.address,
            'hire_date': admin.hire_date,
            'role': admin.role,
            'nationality': admin.nationality,
            'marital_status': admin.marital_status,
            'education_level': admin.education_level,
            'employment_type': admin.employment_type,
            'account_status': admin.account_status,
            'admin_notes': admin.admin_notes,
            'permissions': admin.permissions,
        }
        form = AdminForm(initial=initial_data)

    return render(request, 'accounts/edit_admin.html', {
        'form': form,
        'admin': admin,
    })


def delete_admin_view(request, admin_id):
    admin = get_object_or_404(Admin, id=admin_id)
    if request.method == 'POST':
        admin.delete()
        return redirect('show_admins')
    # أو يمكنك حذف مباشرة بدون تأكيد عبر GET (ليس مفضلًا)
    admin.delete()
    return redirect('show_admins')





def add_admin(request):
    return render(request, 'add_admin.html')

def responsible_dashboard(request):
    return render(request, 'accounts/responsible_dashboard.html')  # ✅ الإداري

def student_dashboard(request):
    return render(request, 'accounts/student_dashboard.html')  # ✅ الطالب


def Data_entry_options(request):
    return render(request, 'accounts/Data_entry_options.html')  # ✅ الأستاذ

def student_points(request):
    return render(request, 'accounts/student_points.html')

def professor_management(request):
    return render(request, 'accounts/professor_management.html')

def student_management(request):
    return render(request, 'accounts/student_management.html')

def control_admin(request):
    return render(request, 'accounts/control_admin.html')


def admin_account(request):
    return render(request, 'accounts/admin_account.html')

def communicate_professors(request):
    return render(request, 'accounts/communicate_professors.html')

def communicate_students(request):
    return render(request, 'accounts/communicate_students.html')

def communicate_admin(request):
    return render(request, 'accounts/communicate_admin.html')

def Data_entry_options(request):
    return render(request, 'accounts/Data_entry_options.html')

def administrative_entry(request):
    return render(request, 'accounts/administrative_entry.html')

def introducing_professors(request):
    return render(request, 'accounts/introducing_professors.html')

def Student_Entry(request):
    return render(request, 'accounts/Student_Entry.html')



def AAAAA(request):
    return render(request, 'accounts/AAAAA.html')

def Login_tudent_space(request):
    return render(request, 'accounts/Login_tudent_space.html')

def Quick_entry_points(request):
    return render(request, 'accounts/Quick_entry_points.html')

def coun(request):
    return render(request, 'accounts/coun.html')

def control(request):
    return render(request, 'accounts/control.html')

def student_account(request):
    return render(request, 'accounts/student_account.html')





def student(request):
    return render(request, 'accounts/student.html')

def coun_teacher(request):
    return render(request, 'accounts/coun_teacher.html')

def control_teacher(request):
    return render(request, 'accounts/control_teacher.html')

def teacher_account(request):
    return render(request, 'accounts/teacher_account.html')


def communicate_students(request):
    return render(request, 'accounts/communicate_students.html')

def communicate_professors(request):
    return render(request, 'accounts/communicate_professors.html')

def communicate_admin(request):
    return render(request, 'accounts/communicate_admin.html')


def student(request):
    return render(request, 'accounts/student.html')


def control_teacher(request):
    return render(request, 'accounts/control_teacher.html')


def coun_teacher(request):
    return render(request, 'accounts/coun_teacher.html')




