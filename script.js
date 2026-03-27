$(document).ready(function() {
  // ============================================
  // Shopping List Application
  // Key Concept: Using $(this) and .parent() for 
  // traversing to delete specific items
  // ============================================
  
  // DOM Elements
  const $itemInput = $('#itemInput');
  const $addButton = $('#addButton');
  const $shoppingList = $('#shoppingList');
  const $totalItems = $('#totalItems');
  const $clearAllBtn = $('#clearAllBtn');
  const $itemCountBadge = $('#itemCountBadge');
  
  // ============================================
  // Helper Functions
  // ============================================
  
  // Function to update item count
  function updateItemCount() {
    // Get all list items (excluding the empty state placeholder)
    const $items = $shoppingList.find('li.list-group-item:not(.empty-state)');
    const count = $items.length;
    
    // Update total items display
    $totalItems.text(count);
    $itemCountBadge.text(count);
    
    // Show/hide empty state message
    if (count === 0) {
      if ($shoppingList.find('.empty-state').length === 0) {
        $shoppingList.append(`
          <li class="empty-state">
            <i class="fas fa-shopping-cart"></i>
            <p>Your shopping list is empty. Add some items above!</p>
          </li>
        `);
      }
    } else {
      $shoppingList.find('.empty-state').remove();
    }
  }
  
  // Helper function to escape HTML to prevent XSS
  function escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function(m) { return map[m]; });
  }
  
  // Show temporary message
  function showTemporaryMessage(message, type) {
    const $alert = $(`
      <div class="alert alert-${type} alert-dismissible fade show alert-floating" role="alert">
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'danger' ? 'fa-trash-alt' : 'fa-info-circle'} me-2"></i>
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      </div>
    `);
    
    $('body').append($alert);
    
    // Auto dismiss after 2 seconds
    setTimeout(() => {
      $alert.fadeOut(300, function() {
        $(this).remove();
      });
    }, 2000);
  }
  
  // ============================================
  // Main Function: Add Item to List
  // ============================================
  
  function addItem(itemName) {
    // Trim and validate input
    const trimmedItem = itemName.trim();
    
    if (trimmedItem === "") {
      showTemporaryMessage('Please enter an item name!', 'warning');
      return false;
    }
    
    // Create new list item with Bootstrap list group styling
    // Each <li> contains the item text and a delete button
    const $newItem = $(`
      <li class="list-group-item">
        <span class="item-text">
          <i class="fas fa-tag text-primary me-2"></i>
          ${escapeHtml(trimmedItem)}
        </span>
        <button class="delete-btn">
          <i class="fas fa-trash-alt"></i> Delete
        </button>
      </li>
    `);
    
    // Append to the shopping list
    $shoppingList.append($newItem);
    
    // ============================================
    // KEY CONCEPT: jQuery Traversing with $(this) and .parent()
    // When the delete button is clicked:
    // 1. $(this) refers to the specific button that was clicked
    // 2. .parent() goes up one level to find the <li> that contains this button
    // 3. .remove() deletes that specific <li> element
    // This ensures ONLY the item with the clicked delete button is removed
    // ============================================
    
    $newItem.find('.delete-btn').on('click', function() {
      // $(this) = the delete button that was clicked
      const $button = $(this);
      
      // .parent() = the <li> element that contains this button
      // This is jQuery traversing - moving up the DOM tree
      const $listItem = $button.parent();
      
      // Get item text for feedback message
      const itemText = $listItem.find('.item-text').text().trim();
      
      // Add removing animation class
      $listItem.addClass('removing');
      
      // After animation, remove the list item
      setTimeout(() => {
        // .remove() deletes the element from the DOM
        $listItem.remove();
        
        // Update the item count after deletion
        updateItemCount();
        
        // Show success feedback
        showTemporaryMessage(`${itemText} removed from bag!`, 'danger');
      }, 300);
    });
    
    // Clear input field
    $itemInput.val('');
    
    // Focus back on input
    $itemInput.focus();
    
    // Update item count
    updateItemCount();
    
    // Show success message
    showTemporaryMessage(`${escapeHtml(trimmedItem)} added to bag!`, 'success');
    
    return true;
  }
  
  // ============================================
  // Event Handlers
  // ============================================
  
  // Add button click handler
  $addButton.on('click', function() {
    const itemValue = $itemInput.val();
    addItem(itemValue);
  });
  
  // Enter key press handler
  $itemInput.on('keypress', function(e) {
    if (e.which === 13) { // Enter key
      e.preventDefault();
      const itemValue = $(this).val();
      addItem(itemValue);
    }
  });
  
  // Clear all items functionality
  $clearAllBtn.on('click', function() {
    const $items = $shoppingList.find('li.list-group-item:not(.empty-state)');
    const count = $items.length;
    
    if (count === 0) {
      showTemporaryMessage('Your list is already empty!', 'info');
      return;
    }
    
    // Add removing animation to all items
    $items.each(function() {
      $(this).addClass('removing');
    });
    
    // Remove all items after animation
    setTimeout(() => {
      $items.remove();
      updateItemCount();
      showTemporaryMessage(`Cleared ${count} item${count !== 1 ? 's' : ''} from your bag!`, 'success');
    }, 300);
  });
  
  // ============================================
  // Initialize Application
  // ============================================
  
  // Initialize item count
  updateItemCount();
  
  // Add some demo items to show how it works
  setTimeout(() => {
    if ($shoppingList.find('.list-group-item:not(.empty-state)').length === 0) {
      addItem('Apples');
      addItem('Milk');
      addItem('Bread');
    }
  }, 500);
  
  // Console log to explain jQuery traversing concept
  console.log('='.repeat(60));
  console.log('🎯 Shopping List Application Ready!');
  console.log('='.repeat(60));
  console.log('💡 jQuery Traversing in action:');
  console.log('   When you click "Delete" on any item:');
  console.log('   1. $(this) → refers to the specific delete button clicked');
  console.log('   2. .parent() → travels up to find the <li> containing that button');
  console.log('   3. .remove() → deletes ONLY that specific <li> element');
  console.log('   This ensures each delete button only removes its own item!');
  console.log('='.repeat(60));
});