from django import template

register = template.Library()

@register.filter
def get_display(obj, field_name):
    try:
        display_method = getattr(obj, f'get_{field_name}_display', None)
        if callable(display_method):
            result = display_method()
            # إذا كانت القيمة هي القيمة الافتراضية (مثلاً '---') أو None، عرض "-"
            if not result or result in ['---', '']:
                return "-"
            return result
        # إذا لم يوجد display method عرض القيمة الخام أو "-"
        value = getattr(obj, field_name, None)
        return value if value else "-"
    except Exception:
        return "-"
 
@register.filter
def get_display_or_dash(obj, field_name):
    try:
        display_method = getattr(obj, f'get_{field_name}_display', None)
        value = getattr(obj, field_name, None)
        if callable(display_method):
            result = display_method()
            return result if result and result != '---' else "-"
        return value or "-"
    except:
        return "-"

