DROP POLICY "Admins can read enquiries" ON public.crm_leads;
DROP POLICY "Admins can create enquiries" ON public.crm_leads;
DROP POLICY "Admins can update enquiries" ON public.crm_leads;
DROP POLICY "Admins can delete enquiries" ON public.crm_leads;

CREATE POLICY "Admins can read enquiries"
ON public.crm_leads FOR SELECT TO authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admins can create enquiries"
ON public.crm_leads FOR INSERT TO authenticated
WITH CHECK (EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admins can update enquiries"
ON public.crm_leads FOR UPDATE TO authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'admin'))
WITH CHECK (EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admins can delete enquiries"
ON public.crm_leads FOR DELETE TO authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'admin'));

REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon, authenticated;
DROP FUNCTION public.has_role(uuid, public.app_role);