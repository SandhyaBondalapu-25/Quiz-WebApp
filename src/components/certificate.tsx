
import * as React from "react";
import { format } from "date-fns";
import { FileCode2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface CertificateProps extends React.HTMLAttributes<HTMLDivElement> {
  studentName: string;
  grade: string;
  date: string;
  scorePercentage: number;
}

export const Certificate = React.forwardRef<HTMLDivElement, CertificateProps>(
  ({ studentName, grade, date, scorePercentage, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "bg-white text-black border-4 border-gray-800 p-8 aspect-[1.414/1] w-full flex flex-col items-center justify-center relative overflow-hidden",
          className
        )}
        {...props}
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20200%20200%22%3E%3Ctext%20x=%2250%25%22%20y=%2250%25%22%20dy=%22.35em%22%20text-anchor=%22middle%22%20font-family=%22monospace%22%20font-size=%2220%22%20fill=%22rgba(0,0,0,0.03)%22%20transform=%22rotate(-20%20100%20100)%22%3Ehtml%3C/text%3E%3C/svg%3E')] bg-repeat opacity-60"></div>
        <div className="absolute inset-4 border-2 border-gray-600 rounded-lg"></div>
        
        <div className="relative z-10 text-center space-y-6">
          <h1 className="text-5xl font-bold text-gray-800 tracking-wider">
            Certificate of Achievement
          </h1>
          <p className="text-gray-600 text-lg">This certificate is proudly presented to</p>
          <h2 className="text-4xl font-headline font-semibold text-gray-900 tracking-wide">
            {studentName}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            for successfully completing the <strong>CodeQuest: HTML</strong> quiz with a grade of <strong>{grade}</strong> and a score of
          </p>
          <p className="text-6xl font-bold text-gray-800">
            {scorePercentage.toFixed(0)}%
          </p>
          <div className="flex justify-around items-center w-full pt-8">
            <div className="text-center">
              <p className="font-semibold text-lg text-gray-700">{format(new Date(date), "MMMM do, yyyy")}</p>
              <hr className="my-2 border-gray-400"/>
              <p className="text-sm text-gray-500">Date</p>
            </div>
            <FileCode2 className="h-20 w-20 text-gray-400 opacity-50"/>
            <div className="text-center">
               <p className="font-semibold text-lg text-gray-700">CodeQuest</p>
              <hr className="my-2 border-gray-400"/>
              <p className="text-sm text-gray-500">Issuing Authority</p>
            </div>
          </div>
        </div>
      </div>
    );
  }
);
Certificate.displayName = "Certificate";

    