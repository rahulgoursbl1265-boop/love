
'use client';

import { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { Skeleton } from './ui/skeleton';
import Image from 'next/image';

interface UpiQrCodeProps {
  upiId: string;
  payeeName: string;
  amount: number;
}

export default function UpiQrCode({ upiId, payeeName, amount }: UpiQrCodeProps) {
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const generateQrCode = async () => {
      setIsLoading(true);
      const orderId = `ORDER-${new Date().getTime()}`;
      const upiUrl = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(
        payeeName
      )}&am=${amount.toFixed(2)}&tn=${encodeURIComponent(
        `Order ${orderId}`
      )}&cu=INR`;

      try {
        const dataUrl = await QRCode.toDataURL(upiUrl, {
          errorCorrectionLevel: 'M',
          margin: 2,
          width: 256,
        });
        setQrCodeDataUrl(dataUrl);
      } catch (err) {
        console.error('Failed to generate QR code', err);
      } finally {
        setIsLoading(false);
      }
    };

    if (amount > 0) {
      generateQrCode();
    }
  }, [upiId, payeeName, amount]);

  return (
    <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-lg">
      {isLoading ? (
        <Skeleton className="w-64 h-64" />
      ) : qrCodeDataUrl ? (
        <Image
          src={qrCodeDataUrl}
          alt="UPI QR Code"
          width={256}
          height={256}
        />
      ) : (
        <p className="text-destructive">Could not generate QR code.</p>
      )}
      <div className="mt-4 text-center">
        <p className="font-semibold text-lg">Scan to Pay / भुगतान करने के लिए स्कैन करें</p>
        <p className="text-muted-foreground">
          Amount / राशि: <span className="font-bold">₹{amount.toFixed(2)}</span>
        </p>
        <p className="text-muted-foreground text-sm">
          To / सेवा मेरे: <span className="font-mono">{upiId}</span>
        </p>
      </div>
    </div>
  );
}
