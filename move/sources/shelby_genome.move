module shelby_genome::shelby_genome {
    use std::string::String;
    use std::vector;
    use aptos_framework::timestamp;
    use aptos_framework::account;
    use aptos_framework::event;

    /// Error codes
    const ENOT_OWNER: u64 = 1;
    const EACCESS_EXPIRED: u64 = 2;

    struct GenomeBlob has store, copy, drop {
        blob_id: String,
        merkle_root: vector<u8>,
        size: u64,
        created_at: u64,
        expiration: u64,
    }

    struct AccessPermission has store, copy, drop {
        authorized_address: address,
        expires_at: u64,
    }

    struct GenomeVault has key {
        blobs: vector<GenomeBlob>,
        permissions: vector<AccessPermission>,
    }

    #[event]
    struct VaultCreatedEvent has drop, store {
        owner: address,
    }

    public entry fun initialize_vault(owner: &signer) {
        let owner_addr = account::get_signer_address(owner);
        if (!exists<GenomeVault>(owner_addr)) {
            move_to(owner, GenomeVault {
                blobs: vector::empty<GenomeBlob>(),
                permissions: vector::empty<AccessPermission>(),
            });
        }
    }

    public entry fun register_genome_blob(
        owner: &signer,
        blob_id: String,
        merkle_root: vector<u8>,
        size: u64,
        duration: u64
    ) acquires GenomeVault {
        let owner_addr = account::get_signer_address(owner);
        let vault = borrow_global_mut<GenomeVault>(owner_addr);
        
        let now = timestamp::now_microseconds();
        let new_blob = GenomeBlob {
            blob_id,
            merkle_root,
            size,
            created_at: now,
            expiration: now + duration,
        };
        vector::push_back(&mut vault.blobs, new_blob);
    }

    public entry fun grant_access(
        owner: &signer,
        authorized: address,
        duration: u64
    ) acquires GenomeVault {
        let owner_addr = account::get_signer_address(owner);
        let vault = borrow_global_mut<GenomeVault>(owner_addr);
        
        let new_permission = AccessPermission {
            authorized_address: authorized,
            expires_at: timestamp::now_microseconds() + duration,
        };
        vector::push_back(&mut vault.permissions, new_permission);
    }
}
