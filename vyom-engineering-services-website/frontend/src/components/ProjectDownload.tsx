import { useState } from 'react';
import { Download, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function ProjectDownload() {
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDownload = async () => {
    setIsDownloading(true);
    setError(null);

    try {
      // Note: This requires a backend endpoint that generates and serves the ZIP file
      // Since the backend cannot generate ZIP files directly in Motoko,
      // this would need to be implemented as a separate service or the user
      // can manually download the source code from their development environment
      
      setError('ZIP download functionality requires backend implementation. Please download the source code from your local development environment or repository.');
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to download project files');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Download Project Source Code</CardTitle>
        <CardDescription>
          Export the complete Vyom Engineering Services website source code
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Download a ZIP archive containing all frontend, backend, and asset files for this project.
          This includes React components, Motoko backend code, images, and configuration files.
        </p>
        
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            onClick={handleDownload}
            disabled={isDownloading}
            className="flex-1"
          >
            {isDownloading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Preparing Download...
              </>
            ) : (
              <>
                <Download className="mr-2 h-4 w-4" />
                Download Project ZIP
              </>
            )}
          </Button>
        </div>

        <div className="text-xs text-muted-foreground space-y-2 pt-2 border-t">
          <p className="font-semibold">Alternative: Manual Download</p>
          <p>
            To download the source code manually from your development environment:
          </p>
          <ol className="list-decimal list-inside space-y-1 ml-2">
            <li>Navigate to your project directory</li>
            <li>Run: <code className="bg-muted px-1 py-0.5 rounded">zip -r vyom-project.zip . -x "node_modules/*" ".dfx/*" "dist/*"</code></li>
            <li>The ZIP file will be created in your project root</li>
          </ol>
        </div>
      </CardContent>
    </Card>
  );
}
