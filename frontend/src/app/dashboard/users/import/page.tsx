"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { ArrowLeft, Upload, CheckCircle, XCircle, AlertCircle, FileText } from "lucide-react";
import toast from "react-hot-toast";
import { apiService, CsvImportRow, CsvImportPreviewResponse } from "@/lib/api";

export default function ImportUsersPage() {
  const router = useRouter();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewData, setPreviewData] = useState<CsvImportPreviewResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importComplete, setImportComplete] = useState(false);

  const handleLogout = () => {
    toast.success("Logged out successfully");
    router.push("/login");
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.name.endsWith('.csv')) {
        toast.error("Please select a CSV file");
        return;
      }
      setSelectedFile(file);
      setPreviewData(null);
      setImportComplete(false);
    }
  };

  const handlePreview = async () => {
    if (!selectedFile) {
      toast.error("Please select a CSV file first");
      return;
    }

    try {
      setLoading(true);
      const response = await apiService.previewCsvImport(selectedFile);
      setPreviewData(response);
      
      if (response.success) {
        toast.success(`Preview complete: ${response.valid_rows} valid rows, ${response.invalid_rows} invalid rows`);
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Failed to preview CSV file";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleImport = async () => {
    if (!previewData || !previewData.success) {
      toast.error("Please preview the CSV file first");
      return;
    }

    try {
      setImporting(true);
      const response = await apiService.confirmCsvImport(previewData.data);
      
      if (response.success) {
        toast.success(`Successfully imported ${response.imported_count} users`);
        setImportComplete(true);
        
        // Redirect to users page after successful import
        setTimeout(() => {
          router.push("/dashboard/users");
        }, 2000);
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Failed to import users";
      toast.error(errorMessage);
    } finally {
      setImporting(false);
    }
  };

  const getRowStatus = (row: CsvImportRow) => {
    if (row.errors && row.errors.length > 0) {
      return { status: "error", icon: XCircle, color: "text-red-500" };
    }
    return { status: "valid", icon: CheckCircle, color: "text-green-500" };
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar onLogout={handleLogout} />
      
      <main className="md:ml-64 transition-all duration-300 ease-in-out">
        <Header title="Import Users" onLogout={handleLogout} />

        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Import Users from CSV
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Upload a CSV file to import multiple users at once
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => router.push("/dashboard/users")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Users
            </Button>
          </div>

          {/* File Upload Section */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Upload CSV File
              </CardTitle>
              <CardDescription>
                Select a CSV file with user data. The file should contain the following columns:
                full_name, email, phone_number, gender, street_address, city, state, zip_code, country, bio
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <input
                    type="file"
                    accept=".csv"
                    onChange={handleFileSelect}
                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                  <Button
                    onClick={handlePreview}
                    disabled={!selectedFile || loading}
                    className="flex items-center gap-2"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Processing...
                      </>
                    ) : (
                      <>
                        <FileText className="h-4 w-4" />
                        Preview
                      </>
                    )}
                  </Button>
                </div>
                
                {selectedFile && (
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      Selected file: <span className="font-medium">{selectedFile.name}</span>
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Preview Results */}
          {previewData && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  Preview Results
                </CardTitle>
                <CardDescription>
                  Review the data before importing. Only valid rows will be imported.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {previewData.total_rows}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Total Rows</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {previewData.valid_rows}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Valid Rows</div>
                  </div>
                  <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                      {previewData.invalid_rows}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Invalid Rows</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {previewData.extra_columns.length}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Extra Columns</div>
                  </div>
                </div>

                {previewData.errors.length > 0 && (
                  <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                    <h4 className="font-medium text-red-800 dark:text-red-200 mb-2">Errors Found:</h4>
                    <ul className="text-sm text-red-700 dark:text-red-300 space-y-1">
                      {previewData.errors.map((error, index) => (
                        <li key={index}>• {error}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {previewData.extra_columns.length > 0 && (
                  <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <h4 className="font-medium text-yellow-800 dark:text-yellow-200 mb-2">Extra Columns (will be ignored):</h4>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">
                      {previewData.extra_columns.join(", ")}
                    </p>
                  </div>
                )}

                {previewData.valid_rows > 0 && (
                  <div className="flex justify-end mb-4">
                    <Button
                      onClick={handleImport}
                      disabled={importing || importComplete}
                      className="flex items-center gap-2"
                    >
                      {importing ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          Importing...
                        </>
                      ) : importComplete ? (
                        <>
                          <CheckCircle className="h-4 w-4" />
                          Import Complete
                        </>
                      ) : (
                        <>
                          <Upload className="h-4 w-4" />
                          Import Confirm
                        </>
                      )}
                    </Button>
                  </div>
                )}

                {/* Data Table */}
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-16">Row</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Full Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Gender</TableHead>
                        <TableHead>City</TableHead>
                        <TableHead>Country</TableHead>
                        <TableHead>Errors</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {previewData.data.map((row) => {
                        const { status, icon: Icon, color } = getRowStatus(row);
                        return (
                          <TableRow key={row.row_number}>
                            <TableCell className="font-medium">{row.row_number}</TableCell>
                            <TableCell>
                              <Badge variant={status === "valid" ? "default" : "destructive"}>
                                <Icon className={`h-3 w-3 mr-1 ${color}`} />
                                {status === "valid" ? "Valid" : "Invalid"}
                              </Badge>
                            </TableCell>
                            <TableCell>{row.full_name}</TableCell>
                            <TableCell>{row.email}</TableCell>
                            <TableCell>{row.phone_number || "-"}</TableCell>
                            <TableCell>{row.gender || "-"}</TableCell>
                            <TableCell>{row.city || "-"}</TableCell>
                            <TableCell>{row.country || "-"}</TableCell>
                            <TableCell>
                              {row.errors && row.errors.length > 0 ? (
                                <div className="text-xs text-red-600 dark:text-red-400">
                                  {row.errors.join(", ")}
                                </div>
                              ) : (
                                "-"
                              )}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Import Complete */}
          {importComplete && (
            <Card className="mb-6">
              <CardContent className="pt-6">
                <div className="text-center">
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-green-600 dark:text-green-400 mb-2">
                    Import Complete!
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Users have been successfully imported. Redirecting to users page...
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
