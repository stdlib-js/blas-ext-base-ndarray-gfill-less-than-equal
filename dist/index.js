/** @license Apache-2.0 */

'use strict';

/**
* Replace elements in a one-dimensional ndarray less than or equal to a provided search element with a specified scalar constant.
*
* @module @stdlib/blas-ext-base-ndarray-gfill-less-than-equal
*
* @example
* var vector = require( '@stdlib/ndarray-vector-ctor' );
* var GenericTensor0D = require( '@stdlib/ndarray-tensor0d-generic' );
* var gfillLessThanEqual = require( '@stdlib/blas-ext-base-ndarray-gfill-less-than-equal' );
*
* var x = vector( [ 0.0, 0.0, 1.0, 0.0, 4.0, -6.0 ], 'generic' );
*
* var searchElement = new GenericTensor0D( 0.0 );
* var alpha = new GenericTensor0D( 5.0 );
* var start = new GenericTensor0D( 0 );
* var end = new GenericTensor0D( 3 );
*
* var out = gfillLessThanEqual( [ x, searchElement, alpha, start, end ] );
* // returns <ndarray>[ 5.0, 5.0, 1.0, 0.0, 4.0, -6.0 ]
*/

// MODULES //

var main = require( './main.js' );


// EXPORTS //

module.exports = main;
