// // import { useState, useEffect } from 'react';
// // import { Upload, FileSpreadsheet, Download, Plus, Trash2, Edit } from 'lucide-react';
// // import { Button } from '@/components/ui/button';
// // import {
// //   Card,
// //   CardContent,
// //   CardDescription,
// //   CardHeader,
// //   CardTitle,
// // } from '@/components/ui/card';
// // import {
// //   Table,
// //   TableBody,
// //   TableCell,
// //   TableHead,
// //   TableHeader,
// //   TableRow,
// // } from '@/components/ui/table';
// // import { Badge } from '@/components/ui/badge';
// // import {
// //   Dialog,
// //   DialogContent,
// //   DialogDescription,
// //   DialogFooter,
// //   DialogHeader,
// //   DialogTitle,
// //   DialogTrigger,
// // } from '@/components/ui/dialog';
// // import { Input } from '@/components/ui/input';
// // import { Label } from '@/components/ui/label';
// // import {
// //   Select,
// //   SelectContent,
// //   SelectItem,
// //   SelectTrigger,
// //   SelectValue,
// // } from '@/components/ui/select';
// // import { toast } from 'sonner';
// // import { transactionsAPI, Transaction } from '@/services/api';
// // import { categories } from '@/utils/mockData';

// // const Transactions = () => {
// //   const [transactions, setTransactions] = useState<Transaction[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [isDialogOpen, setIsDialogOpen] = useState(false);
// //   const [formData, setFormData] = useState({
// //     transactionDate: new Date().toISOString().split('T')[0],
// //     description: '',
// //     amount: '',
// //     category: '',
// //     transactionType: 'debit' as 'debit' | 'credit',
// //     paymentMode: '',
// //     notes: '',
// //   });

// //   useEffect(() => {
// //     fetchTransactions();
// //   }, []);

// //   const fetchTransactions = async () => {
// //     try {
// //       setLoading(true);
// //       const response = await transactionsAPI.getAll();
// //       if (response.data.success) {
// //         setTransactions(response.data.data.transactions);
// //       }
// //     } catch (error) {
// //       console.error('Error fetching transactions:', error);
// //       toast.error('Failed to load transactions');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const file = e.target.files?.[0];
// //     if (file) {
// //       // TODO: Parse CSV/XLSX file and send to backend
// //       toast.success(`File "${file.name}" uploaded successfully! Processing...`);
// //       // For now, just show success message
// //       // In future, parse file and create multiple transactions
// //     }
// //   };

// //   const handleCreateTransaction = async () => {
// //     if (!formData.description || !formData.amount || !formData.category) {
// //       toast.error('Please fill in all required fields');
// //       return;
// //     }

// //     try {
// //       const response = await transactionsAPI.create({
// //         transactionDate: formData.transactionDate,
// //         description: formData.description,
// //         amount: parseFloat(formData.amount),
// //         category: formData.category,
// //         transactionType: formData.transactionType,
// //         paymentMode: formData.paymentMode || undefined,
// //         notes: formData.notes || undefined,
// //       });

// //       if (response.data.success) {
// //         toast.success('Transaction created successfully!');
// //         setIsDialogOpen(false);
// //         setFormData({
// //           transactionDate: new Date().toISOString().split('T')[0],
// //           description: '',
// //           amount: '',
// //           category: '',
// //           transactionType: 'debit',
// //           paymentMode: '',
// //           notes: '',
// //         });
// //         fetchTransactions(); // Refresh the list
// //       }
// //     } catch (error: any) {
// //       console.error('Error creating transaction:', error);
// //       toast.error(error.response?.data?.message || 'Failed to create transaction');
// //     }
// //   };

// //   const handleDelete = async (id: string) => {
// //     if (!confirm('Are you sure you want to delete this transaction?')) {
// //       return;
// //     }

// //     try {
// //       await transactionsAPI.delete(id);
// //       toast.success('Transaction deleted successfully!');
// //       fetchTransactions(); // Refresh the list
// //     } catch (error) {
// //       console.error('Error deleting transaction:', error);
// //       toast.error('Failed to delete transaction');
// //     }
// //   };

// //   const getCategoryColor = (category: string) => {
// //     const colors: { [key: string]: string } = {
// //       'Mandatory/Utility': 'bg-blue-500',
// //       'Non-Mandatory (Food/Grocery/Households)': 'bg-green-500',
// //       'Luxury/Discretionary': 'bg-purple-500',
// //       'Investment/Savings': 'bg-yellow-500',
// //       Travel: 'bg-red-500',
// //       'Adjustment (Refunds/Reversals)': 'bg-gray-500',
// //     };
// //     return colors[category] || 'bg-gray-500';
// //   };

// //   const formatDate = (dateString: string) => {
// //     return new Date(dateString).toLocaleDateString('en-IN', {
// //       year: 'numeric',
// //       month: 'short',
// //       day: 'numeric',
// //     });
// //   };

// //   if (loading) {
// //     return (
// //       <div className="container mx-auto py-8 px-4">
// //         <div className="text-center">Loading transactions...</div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="container mx-auto py-8 px-4">
// //       <div className="flex justify-between items-center mb-8">
// //         <div>
// //           <h1 className="text-3xl font-bold mb-2">Transactions</h1>
// //           <p className="text-muted-foreground">
// //             Manage and categorize your financial transactions
// //           </p>
// //         </div>
// //       </div>

// //       {/* Action Cards */}
// //       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
// //         <Card className="hover:shadow-lg transition-shadow cursor-pointer">
// //           <CardHeader>
// //             <CardTitle className="flex items-center">
// //               <FileSpreadsheet className="mr-2 h-5 w-5 text-primary" />
// //               Upload Bank Statement
// //             </CardTitle>
// //             <CardDescription>Import transactions from CSV or XLSX file</CardDescription>
// //           </CardHeader>
// //           <CardContent>
// //             <label htmlFor="file-upload" className="cursor-pointer">
// //               <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-primary transition-colors">
// //                 <Upload className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
// //                 <p className="text-sm text-muted-foreground">
// //                   Click to upload or drag and drop
// //                 </p>
// //                 <p className="text-xs text-muted-foreground mt-1">CSV or XLSX (MAX. 5MB)</p>
// //               </div>
// //               <input
// //                 id="file-upload"
// //                 type="file"
// //                 accept=".csv,.xlsx"
// //                 onChange={handleFileUpload}
// //                 className="hidden"
// //               />
// //             </label>
// //           </CardContent>
// //         </Card>

// //         <Card className="hover:shadow-lg transition-shadow">
// //           <CardHeader>
// //             <CardTitle className="flex items-center">
// //               <Plus className="mr-2 h-5 w-5 text-primary" />
// //               Add Manual Transaction
// //             </CardTitle>
// //             <CardDescription>Record a transaction manually</CardDescription>
// //           </CardHeader>
// //           <CardContent>
// //             <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
// //               <DialogTrigger asChild>
// //                 <Button className="w-full">
// //                   <Plus className="mr-2 h-4 w-4" />
// //                   Create Transaction
// //                 </Button>
// //               </DialogTrigger>
// //               <DialogContent className="max-w-md">
// //                 <DialogHeader>
// //                   <DialogTitle>Add New Transaction</DialogTitle>
// //                   <DialogDescription>
// //                     Enter the transaction details below
// //                   </DialogDescription>
// //                 </DialogHeader>
// //                 <div className="space-y-4 py-4">
// //                   <div className="space-y-2">
// //                     <Label htmlFor="date">Date *</Label>
// //                     <Input
// //                       id="date"
// //                       type="date"
// //                       value={formData.transactionDate}
// //                       onChange={(e) =>
// //                         setFormData({ ...formData, transactionDate: e.target.value })
// //                       }
// //                     />
// //                   </div>
// //                   <div className="space-y-2">
// //                     <Label htmlFor="description">Description *</Label>
// //                     <Input
// //                       id="description"
// //                       placeholder="e.g., Grocery Shopping"
// //                       value={formData.description}
// //                       onChange={(e) =>
// //                         setFormData({ ...formData, description: e.target.value })
// //                       }
// //                     />
// //                   </div>
// //                   <div className="space-y-2">
// //                     <Label htmlFor="amount">Amount (₹) *</Label>
// //                     <Input
// //                       id="amount"
// //                       type="number"
// //                       placeholder="2500"
// //                       value={formData.amount}
// //                       onChange={(e) =>
// //                         setFormData({ ...formData, amount: e.target.value })
// //                       }
// //                     />
// //                   </div>
// //                   <div className="space-y-2">
// //                     <Label htmlFor="category">Category *</Label>
// //                     <Select
// //                       value={formData.category}
// //                       onValueChange={(value) =>
// //                         setFormData({ ...formData, category: value })
// //                       }
// //                     >
// //                       <SelectTrigger>
// //                         <SelectValue placeholder="Select category" />
// //                       </SelectTrigger>
// //                       <SelectContent>
// //                         {categories.map((cat) => (
// //                           <SelectItem key={cat} value={cat}>
// //                             {cat}
// //                           </SelectItem>
// //                         ))}
// //                       </SelectContent>
// //                     </Select>
// //                   </div>
// //                   <div className="space-y-2">
// //                     <Label htmlFor="type">Transaction Type *</Label>
// //                     <Select
// //                       value={formData.transactionType}
// //                       onValueChange={(value: 'debit' | 'credit') =>
// //                         setFormData({ ...formData, transactionType: value })
// //                       }
// //                     >
// //                       <SelectTrigger>
// //                         <SelectValue />
// //                       </SelectTrigger>
// //                       <SelectContent>
// //                         <SelectItem value="debit">Debit (Expense)</SelectItem>
// //                         <SelectItem value="credit">Credit (Income)</SelectItem>
// //                       </SelectContent>
// //                     </Select>
// //                   </div>
// //                   <div className="space-y-2">
// //                     <Label htmlFor="paymentMode">Payment Mode</Label>
// //                     <Select
// //                       value={formData.paymentMode}
// //                       onValueChange={(value) =>
// //                         setFormData({ ...formData, paymentMode: value })
// //                       }
// //                     >
// //                       <SelectTrigger>
// //                         <SelectValue placeholder="Select payment mode" />
// //                       </SelectTrigger>
// //                       <SelectContent>
// //                         <SelectItem value="Card">Card</SelectItem>
// //                         <SelectItem value="UPI">UPI</SelectItem>
// //                         <SelectItem value="Net Banking">Net Banking</SelectItem>
// //                         <SelectItem value="Cash">Cash</SelectItem>
// //                         <SelectItem value="Other">Other</SelectItem>
// //                       </SelectContent>
// //                     </Select>
// //                   </div>
// //                   <div className="space-y-2">
// //                     <Label htmlFor="notes">Notes (Optional)</Label>
// //                     <Input
// //                       id="notes"
// //                       placeholder="Additional details..."
// //                       value={formData.notes}
// //                       onChange={(e) =>
// //                         setFormData({ ...formData, notes: e.target.value })
// //                       }
// //                     />
// //                   </div>
// //                 </div>
// //                 <DialogFooter>
// //                   <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
// //                     Cancel
// //                   </Button>
// //                   <Button onClick={handleCreateTransaction}>Create Transaction</Button>
// //                 </DialogFooter>
// //               </DialogContent>
// //             </Dialog>
// //           </CardContent>
// //         </Card>
// //       </div>

// //       {/* Transactions Table */}
// //       <Card>
// //         <CardHeader>
// //           <CardTitle>Transaction History</CardTitle>
// //           <CardDescription>
// //             {transactions.length} transaction(s) recorded
// //           </CardDescription>
// //         </CardHeader>
// //         <CardContent>
// //           {transactions.length === 0 ? (
// //             <div className="text-center py-12 text-muted-foreground">
// //               <FileSpreadsheet className="h-16 w-16 mx-auto mb-4 opacity-50" />
// //               <p>No transactions yet. Start by adding one!</p>
// //             </div>
// //           ) : (
// //             <div className="overflow-x-auto">
// //               <Table>
// //                 <TableHeader>
// //                   <TableRow>
// //                     <TableHead>Date</TableHead>
// //                     <TableHead>Description</TableHead>
// //                     <TableHead>Category</TableHead>
// //                     <TableHead>Type</TableHead>
// //                     <TableHead>Mode</TableHead>
// //                     <TableHead className="text-right">Amount</TableHead>
// //                     <TableHead className="text-right">Actions</TableHead>
// //                   </TableRow>
// //                 </TableHeader>
// //                 <TableBody>
// //                   {transactions.map((transaction) => (
// //                     <TableRow key={transaction._id}>
// //                       <TableCell className="font-medium">
// //                         {formatDate(transaction.transactionDate)}
// //                       </TableCell>
// //                       <TableCell>{transaction.description}</TableCell>
// //                       <TableCell>
// //                         <div className="flex items-center">
// //                           <div
// //                             className={`w-2 h-2 rounded-full mr-2 ${getCategoryColor(
// //                               transaction.category
// //                             )}`}
// //                           ></div>
// //                           <span className="text-sm">
// //                             {transaction.category.split('/')[0]}
// //                           </span>
// //                         </div>
// //                       </TableCell>
// //                       <TableCell>
// //                         <Badge
// //                           variant={
// //                             transaction.transactionType === 'credit'
// //                               ? 'default'
// //                               : 'secondary'
// //                           }
// //                         >
// //                           {transaction.transactionType}
// //                         </Badge>
// //                       </TableCell>
// //                       <TableCell>
// //                         <span className="text-sm text-muted-foreground">
// //                           {transaction.paymentMode || 'N/A'}
// //                         </span>
// //                       </TableCell>
// //                       <TableCell
// //                         className={`text-right font-semibold ${
// //                           transaction.transactionType === 'credit'
// //                             ? 'text-green-600'
// //                             : 'text-red-600'
// //                         }`}
// //                       >
// //                         {transaction.transactionType === 'credit' ? '+' : '-'}₹
// //                         {transaction.amount.toLocaleString()}
// //                       </TableCell>
// //                       <TableCell className="text-right">
// //                         <Button
// //                           variant="ghost"
// //                           size="sm"
// //                           onClick={() => handleDelete(transaction._id)}
// //                         >
// //                           <Trash2 className="h-4 w-4 text-red-500" />
// //                         </Button>
// //                       </TableCell>
// //                     </TableRow>
// //                   ))}
// //                 </TableBody>
// //               </Table>
// //             </div>
// //           )}
// //         </CardContent>
// //       </Card>
// //     </div>
// //   );
// // };

// // export default Transactions;


// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// const Transaction = require('../models/Transaction'); // ✅ ADD THIS LINE
// import {
//   Upload,
//   FileSpreadsheet,
//   CheckCircle2,
//   Loader2,
//   ArrowRight,
//   Download,
// } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from '@/components/ui/card';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from '@/components/ui/table';
// import { Badge } from '@/components/ui/badge';
// import { Progress } from '@/components/ui/progress';
// import { toast } from 'sonner';
// import axios from 'axios';

// // Types
// interface Transaction {
//   _id: string;
//   transactionDate: string;
//   description: string;
//   amount: number;
//   category: string;
//   transactionType: 'debit' | 'credit';
//   paymentMode?: string;
//   balance?: number;
// }

// interface MLPrediction {
//   Balance: number;
//   Date: string;
//   Deposit: number;
//   Description: string;
//   Predicted_Category: string;
//   Withdrawal: number;
// }

// const Transactions = () => {
//   const navigate = useNavigate();
//   const [transactions, setTransactions] = useState<Transaction[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [uploading, setUploading] = useState(false);
//   const [uploadProgress, setUploadProgress] = useState(0);

//   useEffect(() => {
//     fetchTransactions();
//   }, []);

//   const fetchTransactions = async () => {
//     try {
//       setLoading(true);
//       const token = localStorage.getItem('authToken');
//       const response = await axios.get('http://localhost:5000/api/transactions', {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (response.data.success) {
//         setTransactions(response.data.data.transactions);
//       }
//     } catch (error) {
//       console.error('Error fetching transactions:', error);
//       toast.error('Failed to load transactions');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     // Validate file type
//     const validTypes = [
//       'text/csv',
//       'application/vnd.ms-excel',
//       'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
//     ];
//     if (!validTypes.includes(file.type) && !file.name.match(/\.(csv|xlsx)$/i)) {
//       toast.error('Please upload a CSV or XLSX file');
//       return;
//     }

//     // Validate file size (5MB max)
//     if (file.size > 5 * 1024 * 1024) {
//       toast.error('File size must be less than 5MB');
//       return;
//     }

//     setUploading(true);
//     setUploadProgress(10);

//     try {
//       // Step 1: Send file to ML model for prediction
//       toast.info('🤖 Analyzing transactions with AI...');
//       setUploadProgress(30);

//       const formData = new FormData();
//       formData.append('file', file);

//       const predictionResponse = await axios.post<MLPrediction[]>(
//         'http://127.0.0.1:6000/predict',
//         formData,
//         {
//           headers: { 'Content-Type': 'multipart/form-data' },
//         }
//       );

      

//       const predictedData = predictionResponse.data;
//       setUploadProgress(60);

//       toast.success('✨ AI analysis complete! Saving transactions...');

//       // Step 2: Transform predicted data to backend format
//       const transformedTransactions = predictedData.map((item) => {
//         const isCredit = item.Deposit > 0;
//         const amount = isCredit ? item.Deposit : item.Withdrawal;

//         // Parse date from "DD-MMM-YY" format to "YYYY-MM-DD"
//         const parsedDate = parseCustomDate(item.Date);

//         return {
//           transactionDate: parsedDate,
//           description: item.Description,
//           amount: amount,
//           category: item.Predicted_Category,
//           transactionType: (isCredit ? 'credit' : 'debit') as 'debit' | 'credit',
//           balance: item.Balance,
//           paymentMode: item.Description.includes('UPI')
//             ? 'UPI'
//             : item.Description.includes('ATM')
//             ? 'ATM'
//             : item.Description.includes('Card')
//             ? 'Card'
//             : 'Other',
//         };
//       });

//       setUploadProgress(80);

//       // Step 3: Send to backend to save in database
//       const token = localStorage.getItem('authToken');
//       const saveResponse = await axios.post(
//         'http://localhost:5000/api/transactions/bulk',
//         { transactions: transformedTransactions },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       setUploadProgress(100);

//       if (saveResponse.data.success) {
//         toast.success(
//           `🎉 Successfully imported ${saveResponse.data.data.count} transactions!`
//         );

//         // Wait a moment for user to see success
//         setTimeout(() => {
//           // Redirect to advisory page
//           navigate('/advisory');
//         }, 1500);
//       }
//     } catch (error: any) {
//       console.error('Error uploading file:', error);
//       if (error.message?.includes('Network Error') || error.code === 'ERR_NETWORK') {
//         toast.error('❌ ML model server not running. Please start it on port 6000.');
//       } else {
//         toast.error(error.response?.data?.message || 'Failed to process file');
//       }
//       setUploadProgress(0);
//     } finally {
//       setUploading(false);
//       // Reset file input
//       e.target.value = '';
//     }
//   };

//   // Helper function to parse custom date format "DD-MMM-YY" to "YYYY-MM-DD"
//   const parseCustomDate = (dateStr: string): string => {
//     const months: { [key: string]: string } = {
//       Jan: '01',
//       Feb: '02',
//       Mar: '03',
//       Apr: '04',
//       May: '05',
//       Jun: '06',
//       Jul: '07',
//       Aug: '08',
//       Sep: '09',
//       Oct: '10',
//       Nov: '11',
//       Dec: '12',
//     };

//     const parts = dateStr.split('-');
//     if (parts.length !== 3) return new Date().toISOString().split('T')[0];

//     const day = parts[0].padStart(2, '0');
//     const month = months[parts[1]] || '01';
//     const year = `20${parts[2]}`;

//     return `${year}-${month}-${day}`;
//   };

//   const getCategoryColor = (category: string) => {
//     const colors: { [key: string]: string } = {
//       'Mandatory/Utility': 'bg-[#009464]',
//       'Non-Mandatory (Food/Grocery/Households)': 'bg-[#00B894]',
//       'Luxury/Discretionary': 'bg-[#006B4D]',
//       'Investment/Savings': 'bg-[#00D9A3]',
//       Travel: 'bg-[#007A52]',
//       Adjustment: 'bg-gray-500',
//     };
//     return colors[category] || 'bg-gray-500';
//   };

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString('en-IN', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//     });
//   };

//   if (loading) {
//     return (
//       <div className="container mx-auto py-8 px-4">
//         <div className="flex flex-col items-center justify-center min-h-[400px]">
//           <Loader2 className="h-12 w-12 animate-spin text-[#009464] mb-4" />
//           <p className="text-muted-foreground">Loading transactions...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container mx-auto py-8 px-4 max-w-7xl">
//       {/* Header */}
//       <div className="mb-8">
//         <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-[#009464] to-[#00B894] bg-clip-text text-transparent">
//           Transaction Management
//         </h1>
//         <p className="text-muted-foreground text-lg">
//           Upload your bank statement for AI-powered categorization
//         </p>
//       </div>

//       {/* Upload Section */}
//       <Card className="mb-8 border-2 border-[#009464]/20 hover:border-[#009464]/40 transition-colors">
//         <CardHeader>
//           <CardTitle className="flex items-center gap-2 text-2xl">
//             <div className="bg-gradient-to-br from-[#009464] to-[#00B894] p-3 rounded-xl">
//               <FileSpreadsheet className="h-6 w-6 text-white" />
//             </div>
//             Upload Bank Statement
//           </CardTitle>
//           <CardDescription className="text-base">
//             Import transactions from CSV or XLSX file. Our AI will automatically
//             categorize them and redirect you to Advisory.
//           </CardDescription>
//         </CardHeader>
//         <CardContent>
//           <label htmlFor="file-upload" className="cursor-pointer">
//             <div
//               className={`border-3 border-dashed rounded-xl p-12 text-center transition-all ${
//                 uploading
//                   ? 'border-[#009464] bg-[#009464]/5'
//                   : 'border-[#009464]/30 hover:border-[#009464] hover:bg-[#009464]/5'
//               }`}
//             >
//               {uploading ? (
//                 <div className="space-y-4">
//                   <Loader2 className="h-16 w-16 animate-spin text-[#009464] mx-auto" />
//                   <div className="space-y-2">
//                     <p className="text-lg font-semibold text-foreground">
//                       {uploadProgress < 40
//                         ? '🤖 AI is analyzing your transactions...'
//                         : uploadProgress < 80
//                         ? '💾 Saving to database...'
//                         : '✨ Almost done!'}
//                     </p>
//                     <Progress value={uploadProgress} className="h-3" />
//                     <p className="text-sm text-muted-foreground">{uploadProgress}% complete</p>
//                   </div>
//                 </div>
//               ) : (
//                 <>
//                   <Upload className="h-16 w-16 mx-auto mb-4 text-[#009464]" />
//                   <p className="text-lg font-semibold text-foreground mb-2">
//                     Click to upload or drag and drop
//                   </p>
//                   <p className="text-sm text-muted-foreground mb-4">
//                     CSV or XLSX files (Maximum 5MB)
//                   </p>
//                   <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
//                     <div className="flex items-center gap-1">
//                       <CheckCircle2 className="h-4 w-4 text-[#009464]" />
//                       AI Categorization
//                     </div>
//                     <div className="flex items-center gap-1">
//                       <CheckCircle2 className="h-4 w-4 text-[#009464]" />
//                       Instant Processing
//                     </div>
//                     <div className="flex items-center gap-1">
//                       <CheckCircle2 className="h-4 w-4 text-[#009464]" />
//                       Secure Upload
//                     </div>
//                   </div>
//                 </>
//               )}
//             </div>
//             <input
//               id="file-upload"
//               type="file"
//               accept=".csv,.xlsx,.xls"
//               onChange={handleFileUpload}
//               disabled={uploading}
//               className="hidden"
//             />
//           </label>
//         </CardContent>
//       </Card>

//       {/* Transactions Table */}
//       <Card className="border-2">
//         <CardHeader>
//           <div className="flex items-center justify-between">
//             <div>
//               <CardTitle className="text-2xl flex items-center gap-2">
//                 <div className="w-1 h-8 bg-[#009464] rounded-full"></div>
//                 Transaction History
//               </CardTitle>
//               <CardDescription className="mt-2">
//                 {transactions.length} transaction(s) recorded
//               </CardDescription>
//             </div>
//             {transactions.length > 0 && (
//               <Button
//                 onClick={() => navigate('/advisory')}
//                 className="bg-[#009464] hover:bg-[#007A52]"
//               >
//                 View Advisory
//                 <ArrowRight className="ml-2 h-4 w-4" />
//               </Button>
//             )}
//           </div>
//         </CardHeader>
//         <CardContent>
//           {transactions.length === 0 ? (
//             <div className="text-center py-16">
//               <div className="bg-[#009464]/10 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
//                 <FileSpreadsheet className="h-12 w-12 text-[#009464]" />
//               </div>
//               <h3 className="text-xl font-semibold mb-2">No transactions yet</h3>
//               <p className="text-muted-foreground mb-6">
//                 Upload your bank statement to get started with AI-powered insights
//               </p>
//               <Button
//                 onClick={() => document.getElementById('file-upload')?.click()}
//                 className="bg-[#009464] hover:bg-[#007A52]"
//               >
//                 <Upload className="mr-2 h-4 w-4" />
//                 Upload Statement
//               </Button>
//             </div>
//           ) : (
//             <div className="overflow-x-auto">
//               <Table>
//                 <TableHeader>
//                   <TableRow className="bg-[#009464]/5">
//                     <TableHead className="font-bold">Date</TableHead>
//                     <TableHead className="font-bold">Description</TableHead>
//                     <TableHead className="font-bold">Category</TableHead>
//                     <TableHead className="font-bold">Type</TableHead>
//                     <TableHead className="font-bold text-right">Amount</TableHead>
//                     <TableHead className="font-bold text-right">Balance</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {transactions.slice(0, 15).map((transaction) => (
//                     <TableRow
//                       key={transaction._id}
//                       className="hover:bg-[#009464]/5 transition-colors"
//                     >
//                       <TableCell className="font-medium">
//                         {formatDate(transaction.transactionDate)}
//                       </TableCell>
//                       <TableCell className="max-w-xs truncate">
//                         {transaction.description}
//                       </TableCell>
//                       <TableCell>
//                         <div className="flex items-center gap-2">
//                           <div
//                             className={`w-2 h-2 rounded-full ${getCategoryColor(
//                               transaction.category
//                             )}`}
//                           ></div>
//                           <span className="text-sm font-medium">
//                             {transaction.category.split('/')[0]}
//                           </span>
//                         </div>
//                       </TableCell>
//                       <TableCell>
//                         <Badge
//                           className={
//                             transaction.transactionType === 'credit'
//                               ? 'bg-[#00B894] hover:bg-[#009464]'
//                               : 'bg-[#006B4D] hover:bg-[#007A52]'
//                           }
//                         >
//                           {transaction.transactionType}
//                         </Badge>
//                       </TableCell>
//                       <TableCell
//                         className={`text-right font-bold ${
//                           transaction.transactionType === 'credit'
//                             ? 'text-[#00B894]'
//                             : 'text-red-600'
//                         }`}
//                       >
//                         {transaction.transactionType === 'credit' ? '+' : '-'}₹
//                         {transaction.amount.toLocaleString('en-IN')}
//                       </TableCell>
//                       <TableCell className="text-right font-semibold text-[#009464]">
//                         ₹{transaction.balance?.toLocaleString('en-IN') || '—'}
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>

//               {transactions.length > 15 && (
//                 <div className="text-center mt-6 p-4 bg-muted rounded-lg">
//                   <p className="text-sm text-muted-foreground">
//                     Showing 15 of {transactions.length} transactions •{' '}
//                     <Button variant="link" className="p-0 h-auto text-[#009464]">
//                       View All
//                     </Button>
//                   </p>
//                 </div>
//               )}
//             </div>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default Transactions;

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Upload,
  FileSpreadsheet,
  CheckCircle2,
  Loader2,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import axios from 'axios';

// Types
interface Transaction {
  _id: string;
  transactionDate: string;
  description: string;
  amount: number;
  category: string;
  transactionType: 'debit' | 'credit';
  paymentMode?: string;
  balance?: number;
}

interface MLPrediction {
  Balance: number;
  Date: string;
  Deposit: number;
  Description: string;
  Predicted_Category: string;
  Withdrawal: number;
}

const Transactions = () => {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      const response = await axios.get('http://localhost:5000/api/transactions', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data.success) {
        setTransactions(response.data.data.transactions);
      }
    } catch (error) {
      console.error('Error fetching transactions:', error);
      toast.error('Failed to load transactions');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = [
      'text/csv',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ];
    if (!validTypes.includes(file.type) && !file.name.match(/\.(csv|xlsx)$/i)) {
      toast.error('Please upload a CSV or XLSX file');
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }

    setUploading(true);
    setUploadProgress(10);

    try {
      // Step 1: Send file to backend proxy (which forwards to ML model)
      toast.info('🤖 Analyzing transactions with AI...');
      setUploadProgress(30);

      const formData = new FormData();
      formData.append('file', file);

      // ✅ Call backend proxy instead of Flask directly
      const predictionResponse = await axios.post<MLPrediction[]>(
        'http://localhost:5000/api/ml/predict',
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      );

      const predictedData = predictionResponse.data;
      setUploadProgress(60);

      toast.success('✨ AI analysis complete! Saving transactions...');

      // Step 2: Transform predicted data to backend format
      const transformedTransactions = predictedData.map((item) => {
        const isCredit = item.Deposit > 0;
        const amount = isCredit ? item.Deposit : item.Withdrawal;

        // Parse date from "DD-MMM-YY" format to "YYYY-MM-DD"
        const parsedDate = parseCustomDate(item.Date);

        return {
          transactionDate: parsedDate,
          description: item.Description,
          amount: amount,
          category: item.Predicted_Category,
          transactionType: (isCredit ? 'credit' : 'debit') as 'debit' | 'credit',
          balance: item.Balance,
          paymentMode: item.Description.includes('UPI')
            ? 'UPI'
            : item.Description.includes('ATM')
            ? 'ATM'
            : item.Description.includes('Card')
            ? 'Card'
            : 'Other',
        };
      });

      setUploadProgress(80);

      // Step 3: Send to backend to save in database
      const token = localStorage.getItem('authToken');
      const saveResponse = await axios.post(
        'http://localhost:5000/api/transactions/bulk',
        { transactions: transformedTransactions },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setUploadProgress(100);

      if (saveResponse.data.success) {
        toast.success(
          `🎉 Successfully imported ${saveResponse.data.data.count} transactions!`
        );

        // Wait a moment for user to see success
        setTimeout(() => {
          // Redirect to advisory page
          navigate('/advisory');
        }, 1500);
      }
    } catch (error: any) {
      console.error('Error uploading file:', error);
      if (error.response?.status === 503) {
        toast.error('❌ ML model server not running. Please start it on port 6000.');
      } else {
        toast.error(error.response?.data?.message || error.response?.data?.error || 'Failed to process file');
      }
      setUploadProgress(0);
    } finally {
      setUploading(false);
      // Reset file input
      e.target.value = '';
    }
  };

  // Helper function to parse custom date format "DD-MMM-YY" to "YYYY-MM-DD"
  const parseCustomDate = (dateStr: string): string => {
    const months: { [key: string]: string } = {
      Jan: '01',
      Feb: '02',
      Mar: '03',
      Apr: '04',
      May: '05',
      Jun: '06',
      Jul: '07',
      Aug: '08',
      Sep: '09',
      Oct: '10',
      Nov: '11',
      Dec: '12',
    };

    const parts = dateStr.split('-');
    if (parts.length !== 3) return new Date().toISOString().split('T')[0];

    const day = parts[0].padStart(2, '0');
    const month = months[parts[1]] || '01';
    const year = `20${parts[2]}`;

    return `${year}-${month}-${day}`;
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Mandatory/Utility': 'bg-[#009464]',
      'Non-Mandatory (Food/Grocery/Households)': 'bg-[#00B894]',
      'Luxury/Discretionary': 'bg-[#006B4D]',
      'Investment/Savings': 'bg-[#00D9A3]',
      Travel: 'bg-[#007A52]',
      Adjustment: 'bg-gray-500',
    };
    return colors[category] || 'bg-gray-500';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <Loader2 className="h-12 w-12 animate-spin text-[#009464] mb-4" />
          <p className="text-muted-foreground">Loading transactions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-[#009464] to-[#00B894] bg-clip-text text-transparent">
          Transaction Management
        </h1>
        <p className="text-muted-foreground text-lg">
          Upload your bank statement for AI-powered categorization
        </p>
      </div>

      {/* Upload Section */}
      <Card className="mb-8 border-2 border-[#009464]/20 hover:border-[#009464]/40 transition-colors">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <div className="bg-gradient-to-br from-[#009464] to-[#00B894] p-3 rounded-xl">
              <FileSpreadsheet className="h-6 w-6 text-white" />
            </div>
            Upload Bank Statement
          </CardTitle>
          <CardDescription className="text-base">
            Import transactions from CSV or XLSX file. Our AI will automatically
            categorize them and redirect you to Advisory.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <label htmlFor="file-upload" className="cursor-pointer">
            <div
              className={`border-3 border-dashed rounded-xl p-12 text-center transition-all ${
                uploading
                  ? 'border-[#009464] bg-[#009464]/5'
                  : 'border-[#009464]/30 hover:border-[#009464] hover:bg-[#009464]/5'
              }`}
            >
              {uploading ? (
                <div className="space-y-4">
                  <Loader2 className="h-16 w-16 animate-spin text-[#009464] mx-auto" />
                  <div className="space-y-2">
                    <p className="text-lg font-semibold text-foreground">
                      {uploadProgress < 40
                        ? '🤖 AI is analyzing your transactions...'
                        : uploadProgress < 80
                        ? '💾 Saving to database...'
                        : '✨ Almost done!'}
                    </p>
                    <Progress value={uploadProgress} className="h-3" />
                    <p className="text-sm text-muted-foreground">{uploadProgress}% complete</p>
                  </div>
                </div>
              ) : (
                <>
                  <Upload className="h-16 w-16 mx-auto mb-4 text-[#009464]" />
                  <p className="text-lg font-semibold text-foreground mb-2">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">
                    CSV or XLSX files (Maximum 5MB)
                  </p>
                  <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <CheckCircle2 className="h-4 w-4 text-[#009464]" />
                      AI Categorization
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle2 className="h-4 w-4 text-[#009464]" />
                      Instant Processing
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle2 className="h-4 w-4 text-[#009464]" />
                      Secure Upload
                    </div>
                  </div>
                </>
              )}
            </div>
            <input
              id="file-upload"
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </CardContent>
      </Card>

      {/* Transactions Table */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl flex items-center gap-2">
                <div className="w-1 h-8 bg-[#009464] rounded-full"></div>
                Transaction History
              </CardTitle>
              <CardDescription className="mt-2">
                {transactions.length} transaction(s) recorded
              </CardDescription>
            </div>
            {transactions.length > 0 && (
              <Button
                onClick={() => navigate('/advisory')}
                className="bg-[#009464] hover:bg-[#007A52]"
              >
                View Advisory
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {transactions.length === 0 ? (
            <div className="text-center py-16">
              <div className="bg-[#009464]/10 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <FileSpreadsheet className="h-12 w-12 text-[#009464]" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No transactions yet</h3>
              <p className="text-muted-foreground mb-6">
                Upload your bank statement to get started with AI-powered insights
              </p>
              <Button
                onClick={() => document.getElementById('file-upload')?.click()}
                className="bg-[#009464] hover:bg-[#007A52]"
              >
                <Upload className="mr-2 h-4 w-4" />
                Upload Statement
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#009464]/5">
                    <TableHead className="font-bold">Date</TableHead>
                    <TableHead className="font-bold">Description</TableHead>
                    <TableHead className="font-bold">Category</TableHead>
                    <TableHead className="font-bold">Type</TableHead>
                    <TableHead className="font-bold text-right">Amount</TableHead>
                    <TableHead className="font-bold text-right">Balance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.slice(0, 15).map((transaction) => (
                    <TableRow
                      key={transaction._id}
                      className="hover:bg-[#009464]/5 transition-colors"
                    >
                      <TableCell className="font-medium">
                        {formatDate(transaction.transactionDate)}
                      </TableCell>
                      <TableCell className="max-w-xs truncate">
                        {transaction.description}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-2 h-2 rounded-full ${getCategoryColor(
                              transaction.category
                            )}`}
                          ></div>
                          <span className="text-sm font-medium">
                            {transaction.category.split('/')[0]}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            transaction.transactionType === 'credit'
                              ? 'bg-[#00B894] hover:bg-[#009464]'
                              : 'bg-[#006B4D] hover:bg-[#007A52]'
                          }
                        >
                          {transaction.transactionType}
                        </Badge>
                      </TableCell>
                      <TableCell
                        className={`text-right font-bold ${
                          transaction.transactionType === 'credit'
                            ? 'text-[#00B894]'
                            : 'text-red-600'
                        }`}
                      >
                        {transaction.transactionType === 'credit' ? '+' : '-'}₹
                        {transaction.amount.toLocaleString('en-IN')}
                      </TableCell>
                      <TableCell className="text-right font-semibold text-[#009464]">
                        ₹{transaction.balance?.toLocaleString('en-IN') || '—'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {transactions.length > 15 && (
                <div className="text-center mt-6 p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    Showing 15 of {transactions.length} transactions •{' '}
                    <Button variant="link" className="p-0 h-auto text-[#009464]">
                      View All
                    </Button>
                  </p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Transactions;

