import { useState } from 'react';
import { Copy, Check, ExternalLink } from 'lucide-react';
import { useGetCanisterUrl } from '@/hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function CanisterUrlDisplay() {
  const { data: canisterUrl, isLoading } = useGetCanisterUrl();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (canisterUrl) {
      await navigator.clipboard.writeText(canisterUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Get the current window location as fallback
  const currentUrl = typeof window !== 'undefined' ? window.location.origin : '';
  const displayUrl = canisterUrl || currentUrl;

  if (isLoading) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Canister URL for DNS Configuration</CardTitle>
          <CardDescription>Loading canister information...</CardDescription>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-12 w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Current Live URL</CardTitle>
        <CardDescription>
          Use this URL for your Zoho DNS configuration
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="flex-1 bg-muted rounded-md px-4 py-3 font-mono text-sm break-all">
            {displayUrl}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handleCopy}
              className="flex-shrink-0"
              title="Copy to clipboard"
            >
              {copied ? (
                <Check className="h-4 w-4 text-green-600" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
            <Button
              variant="outline"
              size="icon"
              asChild
              className="flex-shrink-0"
              title="Open in new tab"
            >
              <a href={displayUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          This is your Internet Computer canister URL. Copy this URL to configure your custom domain in Zoho DNS settings.
        </p>
      </CardContent>
    </Card>
  );
}
