import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { toast } from 'sonner';
import { Loader2, Lock, Phone } from 'lucide-react';

const loginSchema = z.object({
  phone: z.string().min(9, 'رقم الهاتف يجب أن يكون 9 أرقام على الأقل'),
  password: z.string().min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'),
  code: z.string().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function Login() {
  const { login } = useAuth();
  const [step, setStep] = useState<'credentials' | 'otp'>('credentials');
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phone: '',
      password: '',
      code: '',
    },
  });

  const handleSendOTP = async (values: LoginFormValues) => {
    setIsLoading(true);
    try {
      // In a real scenario, we would call the OTP endpoint here
      // await api.post('/otp/send/', { phone: values.phone, password: values.password, purpose: '2fa_login' });
      
      // For now, we'll simulate success and move to OTP step
      // In production, uncomment the API call above
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setStep('otp');
      toast.success('تم إرسال رمز التحقق بنجاح');
    } catch (error) {
      console.error(error);
      toast.error('فشل في إرسال رمز التحقق. تأكد من صحة البيانات.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (values: LoginFormValues) => {
    setIsLoading(true);
    try {
      // Real API call
      // const response = await api.post('/login/password/', {
      //   phone: values.phone,
      //   password: values.password,
      //   code: values.code,
      //   client_type: 'admin'
      // });
      
      // login(response.data.data);

      // Mock login for development
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      login({
        access_token: 'mock_access_token',
        refresh_token: 'mock_refresh_token',
        user: {
          id: 1,
          name: 'Admin User',
          phone: values.phone,
          role: 'admin',
          profile_type: 'employee',
          permissions: ['can_view_orders', 'can_manage_users']
        }
      });
      
      toast.success('تم تسجيل الدخول بنجاح');
    } catch (error) {
      console.error(error);
      toast.error('فشل تسجيل الدخول. تأكد من صحة الرمز.');
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = (values: LoginFormValues) => {
    if (step === 'credentials') {
      handleSendOTP(values);
    } else {
      handleLogin(values);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4" dir="rtl">
      <Card className="w-full max-w-md shadow-lg border-primary/10">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold text-primary">لوحة تحكم الطلبات</CardTitle>
          <CardDescription>
            {step === 'credentials' 
              ? 'أدخل بيانات الدخول للمتابعة' 
              : 'أدخل رمز التحقق المرسل إلى هاتفك'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>رقم الهاتف</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Phone className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input 
                          placeholder="771234567" 
                          className="pr-9" 
                          {...field} 
                          disabled={step === 'otp'}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>كلمة المرور</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input 
                          type="password" 
                          placeholder="******" 
                          className="pr-9" 
                          {...field} 
                          disabled={step === 'otp'}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {step === 'otp' && (
                <FormField
                  control={form.control}
                  name="code"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>رمز التحقق</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="123456" 
                          className="text-center text-lg tracking-widest" 
                          maxLength={6}
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                    جاري المعالجة...
                  </>
                ) : (
                  step === 'credentials' ? 'إرسال رمز التحقق' : 'تسجيل الدخول'
                )}
              </Button>
              
              {step === 'otp' && (
                <Button 
                  type="button" 
                  variant="ghost" 
                  className="w-full" 
                  onClick={() => setStep('credentials')}
                  disabled={isLoading}
                >
                  العودة للخلف
                </Button>
              )}
            </form>
          </Form>
        </CardContent>
        <CardFooter className="flex justify-center">
          <p className="text-xs text-muted-foreground">
            جميع الحقوق محفوظة &copy; {new Date().getFullYear()}
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
