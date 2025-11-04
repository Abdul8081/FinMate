// // const express = require('express');
// // const router = express.Router();
// // const {
// //   createTransaction,
// //   getUserTransactions,
// //   getTransactionById,
// //   updateTransaction,
// //   deleteTransaction,
// //   getSpendingByCategory
// // } = require('../controllers/transactionController');
// // const { protect } = require('../middleware/auth');
// // const { transactionValidation } = require('../middleware/validator');

// // router.use(protect); // All routes require authentication

// // router.route('/')
// //   .get(getUserTransactions)
// //   .post(transactionValidation.create, createTransaction);

// // router.get('/spending/by-category', getSpendingByCategory);

// // router.route('/:id')
// //   .get(getTransactionById)
// //   .put(updateTransaction)
// //   .delete(deleteTransaction);

// // // ML api added
// // router.post('/bulk', protect, async (req, res) => {
// //   try {
// //     const { transactions } = req.body;

// //     if (!Array.isArray(transactions) || transactions.length === 0) {
// //       return res.status(400).json({
// //         success: false,
// //         message: 'Transactions array is required',
// //       });
// //     }

// //     // Add userId to each transaction
// //     const transactionsWithUser = transactions.map((t) => ({
// //       ...t,
// //       userId: req.user._id,
// //     }));

// //     // Bulk insert
// //     const createdTransactions = await Transaction.insertMany(transactionsWithUser);

// //     res.status(201).json({
// //       success: true,
// //       message: 'Transactions created successfully',
// //       data: {
// //         transactions: createdTransactions,
// //         count: createdTransactions.length,
// //       },
// //     });
// //   } catch (error) {
// //     res.status(500).json({
// //       success: false,
// //       message: 'Server error',
// //       error: error.message,
// //     });
// //   }
// // });

// // module.exports = router;


// const express = require('express');
// const router = express.Router();
// const Transaction = require('../models/Transaction'); // ✅ ADD THIS
// const {
//   createTransaction,
//   getUserTransactions,
//   getTransactionById,
//   updateTransaction,
//   deleteTransaction,
//   getSpendingByCategory
// } = require('../controllers/transactionController');
// const { protect } = require('../middleware/auth');
// const { transactionValidation } = require('../middleware/validator');

// // Protected routes
// router.use(protect);

// router.route('/')
//   .get(getUserTransactions)
//   .post(transactionValidation.create, createTransaction);

// router.get('/spending-by-category', getSpendingByCategory);

// // ✅ Bulk create route - FIXED
// router.post('/bulk', async (req, res) => {
//   try {
//     const { transactions } = req.body;

//     console.log('📥 Bulk create request received');
//     console.log('   - User ID:', req.user?._id);
//     console.log('   - Transactions count:', transactions?.length);

//     if (!Array.isArray(transactions) || transactions.length === 0) {
//       console.log('❌ Invalid transactions array');
//       return res.status(400).json({
//         success: false,
//         message: 'Transactions array is required and must not be empty',
//       });
//     }

//     // Validate each transaction has required fields
//     for (let i = 0; i < transactions.length; i++) {
//       const t = transactions[i];
//       if (!t.transactionDate || !t.description || !t.amount || !t.category || !t.transactionType) {
//         console.log(`❌ Transaction ${i} missing required fields:`, t);
//         return res.status(400).json({
//           success: false,
//           message: `Transaction at index ${i} is missing required fields`,
//           transaction: t,
//         });
//       }
//     }

//     // Add userId to each transaction
//     const transactionsWithUser = transactions.map((t) => ({
//       ...t,
//       userId: req.user._id,
//     }));

//     console.log('💾 Inserting transactions into database...');

//     // Bulk insert
//     const createdTransactions = await Transaction.insertMany(transactionsWithUser);

//     console.log(`✅ Successfully created ${createdTransactions.length} transactions`);

//     res.status(201).json({
//       success: true,
//       message: 'Transactions created successfully',
//       data: {
//         transactions: createdTransactions,
//         count: createdTransactions.length,
//       },
//     });
//   } catch (error) {
//     console.error('❌ Bulk create error:', error.message);
//     console.error('Stack trace:', error.stack);
//     res.status(500).json({
//       success: false,
//       message: 'Server error while creating transactions',
//       error: error.message,
//     });
//   }
// });

// router.route('/:id')
//   .get(getTransactionById)
//   .put(updateTransaction)
//   .delete(deleteTransaction);

// module.exports = router;


const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction'); // ✅ REQUIRED
const {
  createTransaction,
  getUserTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
  getSpendingByCategory
} = require('../controllers/transactionController');
const { protect } = require('../middleware/auth');
const { transactionValidation } = require('../middleware/validator');

// Apply authentication middleware
router.use(protect);

// GET all transactions and POST single transaction
router.route('/')
  .get(getUserTransactions)
  .post(transactionValidation.create, createTransaction);

// GET spending by category
router.get('/spending-by-category', getSpendingByCategory);

// POST bulk transactions - ✅ FIXED VERSION
router.post('/bulk', async (req, res) => {
  try {
    const { transactions } = req.body;

    console.log('📥 Bulk create request:');
    console.log('   - User ID:', req.user?._id);
    console.log('   - User email:', req.user?.email);
    console.log('   - Transactions received:', transactions?.length);

    // Validate input
    if (!Array.isArray(transactions) || transactions.length === 0) {
      console.log('❌ Invalid transactions array');
      return res.status(400).json({
        success: false,
        message: 'Transactions array is required and cannot be empty',
      });
    }

    // Log first transaction for debugging
    console.log('   - Sample transaction:', JSON.stringify(transactions[0], null, 2));

    // Transform and validate transactions
    const transactionsToInsert = transactions.map((t, index) => {
      // Validate required fields
      if (!t.transactionDate) {
        throw new Error(`Transaction ${index}: Missing transactionDate`);
      }
      if (!t.description) {
        throw new Error(`Transaction ${index}: Missing description`);
      }
      if (t.amount === undefined || t.amount === null) {
        throw new Error(`Transaction ${index}: Missing amount`);
      }
      if (!t.category) {
        throw new Error(`Transaction ${index}: Missing category`);
      }
      if (!t.transactionType || !['debit', 'credit'].includes(t.transactionType)) {
        throw new Error(`Transaction ${index}: Invalid transactionType (${t.transactionType})`);
      }

      return {
        userId: req.user._id,
        transactionDate: new Date(t.transactionDate),
        description: t.description,
        amount: Number(t.amount),
        category: t.category,
        transactionType: t.transactionType,
        paymentMode: t.paymentMode || undefined,
        balance: t.balance !== undefined ? Number(t.balance) : undefined,
        notes: t.notes || undefined,
      };
    });

    console.log('💾 Attempting to insert', transactionsToInsert.length, 'transactions');

    // Bulk insert with validation
    const createdTransactions = await Transaction.insertMany(transactionsToInsert, {
      ordered: false, // Continue inserting even if some fail
    });

    console.log(`✅ Successfully created ${createdTransactions.length} transactions`);

    res.status(201).json({
      success: true,
      message: `Successfully created ${createdTransactions.length} transactions`,
      data: {
        transactions: createdTransactions,
        count: createdTransactions.length,
      },
    });
  } catch (error) {
    console.error('❌ Bulk create error:');
    console.error('   Message:', error.message);
    console.error('   Name:', error.name);
    console.error('   Stack:', error.stack);

    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        error: error.message,
        details: Object.keys(error.errors).map(key => ({
          field: key,
          message: error.errors[key].message,
        })),
      });
    }

    // Handle bulk write errors
    if (error.name === 'BulkWriteError') {
      return res.status(400).json({
        success: false,
        message: 'Some transactions could not be inserted',
        error: error.message,
        inserted: error.result?.nInserted || 0,
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while creating transactions',
      error: error.message,
    });
  }
});

// Individual transaction routes
router.route('/:id')
  .get(getTransactionById)
  .put(updateTransaction)
  .delete(deleteTransaction);

module.exports = router;
