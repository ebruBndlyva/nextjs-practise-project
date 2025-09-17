"use client";
import React from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import loginUser from "@/actions/login";
import useAuthStore from "@/hooks/useAuth";
import { startSession } from "@/lib/session";
import { toast } from "sonner";
import { error } from "console";
import { Loader2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
// Form schema
const formSchema = z.object({
  email: z.string().min(5, {
    message: "Email must be at least 5 characters.",
  }),
  password: z.string().min(8, {
    message: "Password must be at least 8 characters.",
  }),
});

const Login = () => {
  const { loader, setLoader } = useAuthStore() as {
    loader: boolean;
    setLoader: (value: boolean) => void;
  };
const router = useRouter()
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    setLoader(true);
    loginUser(values.email, values.password)
      .then(
        (res) => {
          startSession(res.user, res.jwt);
          toast.success("Login Successful", {
            position: "top-right",
            style: { backgroundColor: "green" },
          });
          setLoader(false);
          router.push("/");
        },
        (error) => {
          console.log(error);
          toast.error("Something went wrong");
        }
      )
      .finally(() => {
        setLoader(false);
      });
  }
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-8 w-4/5 grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  placeholder="john.doe@example.com"
                  type="email"
                  {...field}
                />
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
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input placeholder="........" type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button className="w-full bg-blue-600 hover:bg-blue-700" type="submit">
          {loader ? <Loader2Icon className="animate-spin" /> : "Login"}
        </Button>
      </form>
      <div className="mt-8">
        <Label className="font-semibold">
          Hesabiniz yoxdur?
          <Link className="text-blue-600 hover:underline" href="/register">
            Qeydiyyatdan keç
          </Link>
        </Label>
      </div>
    </Form>
  );
};

export default Login;
