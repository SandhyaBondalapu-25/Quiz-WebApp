
import * as React from "react";
import { format } from "date-fns";
import { FileCode2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface CertificateProps extends React.HTMLAttributes<HTMLDivElement> {
  studentName: string;
  grade: string;
  date: string;
}

export const Certificate = React.forwardRef<HTMLDivElement, CertificateProps>(
  ({ studentName, grade, date, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "bg-card text-card-foreground border-4 border-primary/50 p-8 aspect-[1.414/1] w-full flex flex-col items-center justify-center relative overflow-hidden",
          className
        )}
        {...props}
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20200%20200%22%3E%3Ctext%20x=%2250%25%22%20y=%2250%25%22%20dy=%22.35em%22%20text-anchor=%22middle%22%20font-family=%22monospace%22%20font-size=%2220%22%20fill=%22hsl(215%2028%25%2065%25%20/%200.05)%22%20transform=%22rotate(-20%20100%20100)%22%3Ehtml%3C/text%3E%3C/svg%3E')] bg-repeat opacity-60"></div>
        <div className="absolute inset-4 border-2 border-primary/30 rounded-lg"></div>
        
        <div className="relative z-10 text-center space-y-6">
          <h1 className="text-5xl font-bold text-primary tracking-wider [text-shadow:0_0_12px_hsl(var(--primary))]">
            Certificate of Achievement
          </h1>
          <p className="text-muted-foreground text-lg">This certificate is proudly presented to</p>
          <h2 className="text-4xl font-headline font-semibold text-foreground tracking-wide">
            {studentName}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            for successfully completing the <strong>CodeQuest: HTML</strong> quiz with a grade of
          </p>
          <p className="text-6xl font-bold text-primary [text-shadow:0_0_12px_hsl(var(--primary))]">
            {grade}
          </p>
          <div className="flex justify-around items-center w-full pt-8">
            <div className="text-center">
              <p className="font-semibold text-lg">{format(new Date(date), "MMMM do, yyyy")}</p>
              <hr className="my-2 border-muted-foreground/50"/>
              <p className="text-sm text-muted-foreground">Date</p>
            </div>
            <FileCode2 className="h-20 w-20 text-primary opacity-50"/>
            <div className="text-center">
               <p className="font-semibold text-lg">CodeQuest</p>
              <hr className="my-2 border-muted-foreground/50"/>
              <p className="text-sm text-muted-foreground">Issuing Authority</p>
            </div>
          </div>
        </div>
      </div>
    );
  }
);
Certificate.displayName = "Certificate";
