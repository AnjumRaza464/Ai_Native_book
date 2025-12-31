'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { addEmail, type WaitlistError } from '@/lib/waitlist';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface WaitlistFormProps {
  onSuccess?: (email: string) => void;
  onError?: (error: WaitlistError) => void;
}

const errorMessages: Record<WaitlistError, string> = {
  INVALID_EMAIL: 'Please enter a valid email address.',
  DUPLICATE_EMAIL: 'This email is already on the waitlist.',
  STORAGE_UNAVAILABLE: 'Unable to save. Please check your browser settings.',
  STORAGE_FULL: 'Storage is full. Please try again later.',
};

export function WaitlistForm({ onSuccess, onError }: WaitlistFormProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      setStatus('error');
      setMessage('Please enter your email address.');
      return;
    }

    setStatus('loading');

    // Simulate a brief delay for UX
    await new Promise((resolve) => setTimeout(resolve, 500));

    const result = addEmail(email);

    if (result.success) {
      setStatus('success');
      setMessage(result.message);
      setEmail('');
      onSuccess?.(email);
    } else {
      setStatus('error');
      setMessage(errorMessages[result.error]);
      onError?.(result.error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== 'idle') setStatus('idle');
          }}
          disabled={status === 'loading' || status === 'success'}
          className="flex-1"
          aria-label="Email address"
        />
        <Button
          type="submit"
          disabled={status === 'loading' || status === 'success'}
          className="min-w-[120px]"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Joining...
            </>
          ) : status === 'success' ? (
            <>
              <CheckCircle className="mr-2 h-4 w-4" />
              Joined!
            </>
          ) : (
            'Join Waitlist'
          )}
        </Button>
      </div>

      {/* Status message */}
      {message && (
        <div
          className={`flex items-center gap-2 text-sm ${
            status === 'success' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
          }`}
          role="alert"
        >
          {status === 'success' ? (
            <CheckCircle className="h-4 w-4" />
          ) : (
            <AlertCircle className="h-4 w-4" />
          )}
          {message}
        </div>
      )}
    </form>
  );
}
