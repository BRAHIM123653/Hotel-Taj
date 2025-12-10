from django.urls import path
from . import views
from django.conf import settings
from django.conf.urls.static import static
from .views import add_admin_view, show_admins_view, edit_admin_view, delete_admin_view
from .views import add_teacher_view
from .views import add_student_view  # تأكد استيراد الدالة المناسبة
from .views import start_manual_input
from accounts.views import teacher_students
from .views import suggested_images_view
from .views import get_students_by_semester, get_teachers
from .views import student_space




urlpatterns = [
    path('', views.homepage, name='home'),
    path('login/', views.login_view, name='login'),
    path('accounts/login/', views.login_view, name='login'),
    path('dashboard/responsible/add-admin/', views.add_admin_view, name='add_admin'),
    path('dashboard/responsible/', views.responsible_dashboard, name='responsible_dashboard'),
    path('dashboard/student/', views.student_dashboard, name='student_dashboard'),
    path('dashboard/teacher/', views.teacher_dashboard, name='teacher_dashboard'),
    path('Data/entry/options/', views.Data_entry_options, name='Data_entry_options'),
    path('dashboard/responsible/show-admins/', show_admins_view, name='show_admins'),
    path('dashboard/responsible/edit-admin/<int:admin_id>/', edit_admin_view, name='edit_admin'),
    path('dashboard/responsible/delete-admin/<int:admin_id>/', delete_admin_view, name='delete_admin'),

    path('add/teacher/', add_teacher_view, name='add_teacher'),
    path('show/teachers/', views.show_teachers_view, name='show_teachers'),
    path('teachers/edit/<int:teacher_id>/', views.edit_teacher_view, name='edit_teacher'),
    path('teachers/delete/<int:teacher_id>/', views.delete_teacher_view, name='delete_teacher'),
    path('teachers/<int:teacher_id>/add-assignment/', views.add_assignment_view, name='add_assignment'),
    path('teachers/', views.list_teachers_view, name='list_teachers'),

    path('teachers/<int:teacher_id>/assignments/', views.list_teacher_assignments, name='teacher_assignments'),
    path('assignments/edit/<int:assignment_id>/', views.edit_assignment_view, name='edit_assignment'),
    path('assignments/delete/<int:assignment_id>/', views.delete_assignment_view, name='delete_assignment'),
    path('api/assignment/<int:assignment_id>/', views.get_assignment_data, name='get_assignment_data'),
    path('ajax/get-subject-code/', views.ajax_get_subject_code, name='get_subject_code'),
    path('ajax/load-subjects/', views.ajax_load_subjects, name='ajax_load_subjects'),
    path('ajax/get-subject-code/', views.ajax_get_subject_code, name='ajax_get_subject_code'),


    path('upload_file', views.upload_file, name='upload_file'),
    path('retrieve_files', views.retrieve_files, name='retrieve_files'),
    path('retrieve_files_detail', views.retrieve_files_detail, name='retrieve_files_detail'),
    path('upload-profile-image/', views.upload_profile_image, name='upload_profile_image'),
    path('save-suggested-image', views.save_suggested_image, name='save_suggested_image'),
    path('upload_profile_image', views.upload_profile_image, name='upload_profile_image'),
    path('suggested-images/', suggested_images_view, name='suggested_images'),

    path('api/students', views.get_students_by_semester, name='get_students_by_semester'),
    path('api/teachers', get_teachers, name='get_teachers'),
    path('api/teachers-by-track', get_teachers, name='get_teachers_by_track'),
    path('Student_space', student_space, name='student_space'),

    path('post/administrative/ads/', views.post_administrative_ads, name='post_administrative_ads'),
    path('post/professors/ads/', views.post_professors_ads, name='post_professors_ads'),
    path('announcement/list/admin/', views.admin_announcement_list, name='announcement_list_admin'),
    path('announcement/list/teacher/', views.teacher_announcement_list, name='announcement_list_teacher'),
    path('announcement/list/student/', views.student_announcement_list, name='announcement_list_student'),
    path('post/professors/ads/', views.post_professors_ads, name='post_professors_ads'),
    path('get-teacher-announcements/', views.get_teacher_announcements, name='get_teacher_announcements'),
    path('api/delete-announcement/<int:announcement_id>/', views.api_delete_announcement, name='api_delete_announcement'),
    path('api/edit-announcement/<int:announcement_id>/', views.api_edit_announcement, name='api_edit_announcement'),
    path('api/post-announcement/', views.api_post_announcement, name='api_post_announcement'),
    path('toggle-like/', views.toggle_like, name='toggle_like'),
    path('announcements/<int:announcement_id>/likes/', views.get_likes, name='get_likes'),
    path('react/', views.react_to_announcement, name='react_to_announcement'),
    path('announcements/<int:announcement_id>/likes_count/', views.likes_count, name='likes_count'),
    path('react/delete/', views.delete_reaction, name='delete_reaction'),









    

    








    path('add/student/', add_student_view, name='add_student'),
    path('api/generate_student_number/', views.generate_student_number, name='generate_student_number'),
    path('students/', views.show_students_view, name='show_students'),
    path('students/edit/<int:student_id>/', views.edit_student_view, name='edit_student'),
    path('students/delete/<int:student_id>/', views.delete_student_view, name='delete_student'),



    path('student/points/', views.student_points, name='Student_points'),
    path('professor/management/', views.professor_management, name='Professor_Management'),
    path('student/management/', views.student_management, name='Student_Management'),
    path('control/admin/', views.control_admin, name='control_admin'),
    path('admin/account/', views.admin_account, name='admin_account'),
    path('communicate/professors/', views.communicate_students, name='communicate_students'),
    path('communicate/professors/', views.communicate_professors, name='communicate_professors'),
    path('communicate/admin/', views.communicate_admin, name='communicate_admin'),
    path('Data/entry/options/', views.Data_entry_options, name='Data_entry_options'),
    path('administrative/entry/', views.administrative_entry, name='administrative_entry'),
    path('introducing/professors/', views.introducing_professors, name='introducing_professors'),
    path('Student/Entry/', views.Student_Entry, name='Student_Entry'),

    path('AAAAA/', views.AAAAA, name='AAAAA'),
    path('Login/tudent_space/', views.Login_tudent_space, name='Login_tudent_space'),
    path('Quick/entry/points/', views.Quick_entry_points, name='Quick_entry_points'),
    path('coun/', views.coun, name='coun'),
    path('control/', views.control, name='control'),
    path('student/account/', views.student_account, name='student_account'),


    path('control/teacher/', views.control_teacher, name='control_teacher'),
    path('coun/teacher/', views.coun_teacher, name='coun_teacher'),
    path('student/', views.student, name='student'),
    path('teacher/account/', views.teacher_account, name='teacher_account'),
    path('manual/input/', views.manual_input, name='manual_input'),
    path("teacher_students_by_semester", views.teacher_students_by_semester, name="teacher_students_by_semester"),
    path("get_teacher_semesters/", views.get_teacher_semesters, name="get_teacher_semesters"),
    path('grades/ajax-bulk-entry/<str:semester>/<str:grade_type>/', views.ajax_bulk_entry, name='ajax_bulk_entry'),
    path('grades/clear/<str:semester>/<str:grade_type>/', views.clear_bulk_grades, name='clear_bulk_grades'),






    path('save_grade', views.save_grade, name='save_grade'),
    path('start/manual/input/', start_manual_input, name='start_manual_input'),
    path('get_student_info', views.get_student_info, name='get_student_info'),
    path("teacher_students", teacher_students, name="teacher_students"),
    path('students-directory/', views.students_directory, name='students_directory'),
    path('directory/', views.students_directory, name='students_directory'),
    path('directory/edit/<str:student_number>/', views.edit_student_from_directory, name='edit_student_from_directory'),
    path('directory/delete_grades/<str:student_number>/', views.delete_student_grades, name='delete_student_grades'),

    path('advanced/entry/', views.advanced_entry, name='advanced_entry'),


    




]





    


if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
